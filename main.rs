use eframe::egui;
use std::fs;

use aes_gcm::{
    aead::{Aead, KeyInit, OsRng},
    Aes128Gcm, Aes256Gcm, Key as AesKey, Nonce as AesNonce,
};
use chacha20poly1305::{
    aead::{Aead as ChaChaAead, KeyInit as ChaChaKeyInit},
    ChaCha20Poly1305, Key as ChaChaKey, Nonce as ChaChaNonce, XChaCha20Poly1305, XNonce,
};
use rand::RngCore;

#[derive(Debug, Clone, PartialEq)]
enum Algorithm {
    AesGcm256,
    AesGcm128,
    ChaCha20Poly1305,
    XChaCha20Poly1305,
}

impl Default for Algorithm {
    fn default() -> Self {
        Algorithm::AesGcm256
    }
}

#[derive(Default)]
struct CryptoApp {
    input_file: String,
    output_file: String,
    password: String,
    confirm_password: String,
    selected_algorithm: Algorithm,
    status_message: String,
    is_encrypting: bool,
    show_password: bool,
    show_info_window: bool,
}

impl CryptoApp {
    fn new(cc: &eframe::CreationContext<'_>) -> Self {
        let style = (*cc.egui_ctx.style()).clone();
        cc.egui_ctx.set_style(style);
        Self::default()
    }

    /* ------------------------------------------------- */
    /* Publika anrop från UI                             */
    /* ------------------------------------------------- */
    fn encrypt_file(&mut self) {
        if self.password.is_empty() {
            self.status_message = "Lösenord krävs!".into();
            return;
        }
        if self.input_file.is_empty() || self.output_file.is_empty() {
            self.status_message = "Både input och output fil måste anges!".into();
            return;
        }
        match self.perform_encryption() {
            Ok(_) => self.status_message = format!("✓ Kryptering klar! Sparad till: {}", self.output_file),
            Err(e) => self.status_message = format!("✗ Fel vid kryptering: {}", e),
        }
    }

    fn decrypt_file(&mut self) {
        if self.password.is_empty() {
            self.status_message = "Lösenord krävs!".into();
            return;
        }
        if self.input_file.is_empty() || self.output_file.is_empty() {
            self.status_message = "Både input och output fil måste anges!".into();
            return;
        }
        match self.perform_decryption() {
            Ok(_) => self.status_message = format!("✓ Dekryptering klar! Sparad till: {}", self.output_file),
            Err(e) => self.status_message = format!("✗ Fel vid dekryptering: {}", e),
        }
    }

    /* ------------------------------------------------- */
    /* Intern kryptering / dekryptering                  */
    /* ------------------------------------------------- */
    fn perform_encryption(&self) -> Result<(), Box<dyn std::error::Error>> {
        let plaintext = fs::read(&self.input_file)?;
        let key_material = self.derive_key_from_password(&self.password);

        let (ciphertext, nonce): (Vec<u8>, Vec<u8>) = match self.selected_algorithm {
            Algorithm::AesGcm256 => self.encrypt_aes_gcm::<Aes256Gcm>(&plaintext, &key_material[..32])?,
            Algorithm::AesGcm128 => self.encrypt_aes_gcm::<Aes128Gcm>(&plaintext, &key_material[..16])?,
            Algorithm::ChaCha20Poly1305 => self.encrypt_chacha20(&plaintext, &key_material[..32])?,
            Algorithm::XChaCha20Poly1305 => self.encrypt_xchacha20(&plaintext, &key_material[..32])?,
        };

        let mut out = nonce;
        out.extend_from_slice(&ciphertext);
        fs::write(&self.output_file, out)?;
        Ok(())
    }

    fn perform_decryption(&self) -> Result<(), Box<dyn std::error::Error>> {
        let encrypted = fs::read(&self.input_file)?;
        let key_material = self.derive_key_from_password(&self.password);

        let plaintext = match self.selected_algorithm {
            Algorithm::AesGcm256 | Algorithm::AesGcm128 => {
                if encrypted.len() < 12 {
                    return Err("Ogiltig krypterad fil".into());
                }
                let (nonce, ct) = encrypted.split_at(12);
                match self.selected_algorithm {
                    Algorithm::AesGcm256 => self.decrypt_aes_gcm::<Aes256Gcm>(ct, &key_material[..32], nonce)?,
                    Algorithm::AesGcm128 => self.decrypt_aes_gcm::<Aes128Gcm>(ct, &key_material[..16], nonce)?,
                    _ => unreachable!(),
                }
            }
            Algorithm::ChaCha20Poly1305 => {
                if encrypted.len() < 12 {
                    return Err("Ogiltig krypterad fil".into());
                }
                let (nonce, ct) = encrypted.split_at(12);
                self.decrypt_chacha20(ct, &key_material[..32], nonce)?
            }
            Algorithm::XChaCha20Poly1305 => {
                if encrypted.len() < 24 {
                    return Err("Ogiltig krypterad fil".into());
                }
                let (nonce, ct) = encrypted.split_at(24);
                self.decrypt_xchacha20(ct, &key_material[..32], nonce)?
            }
        };

        fs::write(&self.output_file, plaintext)?;
        Ok(())
    }

    /* ------------------------------------------------- */
    /* AES‑GCM                                           */
    /* ------------------------------------------------- */
    fn encrypt_aes_gcm<C: Aead + KeyInit>(
        &self,
        plaintext: &[u8],
        key_bytes: &[u8],
    ) -> Result<(Vec<u8>, Vec<u8>), Box<dyn std::error::Error>> {
        let cipher = C::new(AesKey::<C>::from_slice(key_bytes));
        let mut nonce_bytes = [0u8; 12];
        OsRng.fill_bytes(&mut nonce_bytes);
        let nonce = AesNonce::from_slice(&nonce_bytes);
        let ct = cipher.encrypt(nonce, plaintext)?;
        Ok((ct, nonce_bytes.to_vec()))
    }

    fn decrypt_aes_gcm<C: Aead + KeyInit>(
        &self,
        ciphertext: &[u8],
        key_bytes: &[u8],
        nonce_bytes: &[u8],
    ) -> Result<Vec<u8>, Box<dyn std::error::Error>> {
        let cipher = C::new(AesKey::<C>::from_slice(key_bytes));
        let nonce = AesNonce::from_slice(nonce_bytes);
        let pt = cipher.decrypt(nonce, ciphertext)?;
        Ok(pt)
    }

    /* ------------------------------------------------- */
    /* ChaCha20‑Poly1305 (12‑byte nonce)                 */
    /* ------------------------------------------------- */
    fn encrypt_chacha20(
        &self,
        plaintext: &[u8],
        key_bytes: &[u8],
    ) -> Result<(Vec<u8>, Vec<u8>), Box<dyn std::error::Error>> {
        let cipher = ChaCha20Poly1305::new(ChaChaKey::from_slice(key_bytes));
        let mut nonce_bytes = [0u8; 12];
        OsRng.fill_bytes(&mut nonce_bytes);
        let nonce = ChaChaNonce::from_slice(&nonce_bytes);
        let ct = cipher.encrypt(nonce, plaintext)?;
        Ok((ct, nonce_bytes.to_vec()))
    }

    fn decrypt_chacha20(
        &self,
        ciphertext: &[u8],
        key_bytes: &[u8],
        nonce_bytes: &[u8],
    ) -> Result<Vec<u8>, Box<dyn std::error::Error>> {
        let cipher = ChaCha20Poly1305::new(ChaChaKey::from_slice(key_bytes));
        let nonce = ChaChaNonce::from_slice(nonce_bytes);
        let pt = cipher.decrypt(nonce, ciphertext)?;
        Ok(pt)
    }

    /* ------------------------------------------------- */
    /* XChaCha20‑Poly1305 (24‑byte nonce)                */
    /* ------------------------------------------------- */
    fn encrypt_xchacha20(
        &self,
        plaintext: &[u8],
        key_bytes: &[u8],
    ) -> Result<(Vec<u8>, Vec<u8>), Box<dyn std::error::Error>> {
        let cipher = XChaCha20Poly1305::new(ChaChaKey::from_slice(key_bytes));
        let mut nonce_bytes = [0u8; 24];
        OsRng.fill_bytes(&mut nonce_bytes);
        let nonce = XNonce::from_slice(&nonce_bytes);
        let ct = cipher.encrypt(nonce, plaintext)?;
        Ok((ct, nonce_bytes.to_vec()))
    }

    fn decrypt_xchacha20(
        &self,
        ciphertext: &[u8],
        key_bytes: &[u8],
        nonce_bytes: &[
