---
id: hmac
order: 5
title: Understanding HMAC Internals Through Webhook Verification in Go
publishedDate: MAY 20, 2026
readTime: 6 min read
category: CRYPTOGRAPHY
summary: Explore the cryptography behind Hash-based Message Authentication Codes (HMAC) and how to implement safe webhook verification in Go.
---
### HMAC Cryptographic Signatures

When receiving webhook payloads from third-party services (like Stripe, GitHub, or Shopify), you cannot trust the HTTP header unilaterally. Any attacker could spoof the POST request. To secure this trust, services send a signature calculated with a shared secret key over the payload using **HMAC (Hash-based Message Authentication Code)**.

#### Why Simple Hashing Fails
A naive approach would be hashing the key and the message together:
```
Hash(key + msg)
```
This is vulnerable to **length extension attacks**. Attackers can append data and calculate a valid signature without knowing the secret key. 

#### The HMAC Construction Formulation
HMAC resolves this by hashing twice, utilizing inner and outer padding arrays:
```
HMAC(K, m) = H((K' ⊕ opad) || H((K' ⊕ ipad) || m))
```
- `K'` is the secret key.
- `opad` is outer padding (value `0x5c` repeated).
- `ipad` is inner padding (value `0x36` repeated).

#### Implementing Secure Checksums in Go
Here is a secure production-grade implementation of HMAC authentication verification using SHA-256 in Golang:

```go
package main

import (
    "crypto/hmac"
    "crypto/sha256"
    "crypto/subtle"
    "encoding/hex"
    "errors"
)

// VerifySignature validates payload source authenticity
func VerifySignature(payload []byte, hexSignature string, secret []byte) (bool, error) {
    mac := hmac.New(sha256.New, secret)
    _, err := mac.Write(payload)
    if err != nil {
        return false, err
    }
    expectedMAC := mac.Sum(nil)
    
    actualMAC, err := hex.DecodeString(hexSignature)
    if err != nil {
        return false, errors.New("invalid signature encoding")
    }

    // Critical: Use ConstantTimeCompare to mitigate timing side-channel attacks
    return subtle.ConstantTimeCompare(expectedMAC, actualMAC) == 1, nil
}
```

#### Security Best Practices
1. **Never use standard string comparison**: `a == b` executes in linear time, leaking signature byte patterns.
2. **Rotate secrets periodically**: Enable key transition periods.
