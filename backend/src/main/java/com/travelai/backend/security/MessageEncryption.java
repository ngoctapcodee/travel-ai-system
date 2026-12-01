package com.travelai.backend.security;

import com.travelai.backend.entity.ChatMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.Base64;

@Service
public class MessageEncryption {
    private final MessageCryptography cryptography;

    @Autowired
    public MessageEncryption(@Value("${travelai.message-key:}") String encodedKey) {
        String value = encodedKey == null ? "" : encodedKey.trim();
        try {
            cryptography = value.isBlank() ? null : new MessageCryptography(Base64.getDecoder().decode(value));
        } catch (IllegalArgumentException error) {
            throw new IllegalStateException("Invalid TRAVELAI_MESSAGE_KEY configuration (expected 32-byte Base64)", error);
        }
    }

    public MessageEncryption(String encodedKey, String ignoredLegacyFile) {
        this(encodedKey);
    }

    public String encrypt(String content, Long sender, Long receiver) {
        if (cryptography == null) throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                "Chưa cấu hình khóa mã hóa tin nhắn trên server.");
        return cryptography.encrypt(content, sender, receiver);
    }

    public String read(ChatMessage message) {
        if (message.getContentEncryption() == null) return message.getContent();
        if (!MessageCryptography.VERSION.equals(message.getContentEncryption()) || cryptography == null) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Không thể giải mã tin nhắn trên server.");
        }
        try {
            return cryptography.decrypt(message.getContent(), message.getSenderId(), message.getReceiverId());
        } catch (IllegalStateException error) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Không thể giải mã tin nhắn trên server.", error);
        }
    }
}
