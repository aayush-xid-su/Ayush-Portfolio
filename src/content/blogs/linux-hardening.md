---
id: linux-hardening
order: 3
title: Hardening Your Linux Server: A Practical Guide
publishedDate: MAY 1, 2026
readTime: 5 min read
category: HARDENING
summary: An offensive practitioner's checklist to securing Linux kernels, configuring strict system policies, and preventing lateral movement.
---
### Practical Host Hardening Guidelines

Securing an exposed server starts from reducing attack surfaces to the absolute minimum.

#### Step 1: Secure SSH Access
In `/etc/ssh/sshd_config`, apply these explicit configurations:
```bash
Port 2222                 # Relocate default port
PermitRootLogin no        # Strictly deny root control
PasswordAuthentication no # Enforce private keys only
X11Forwarding no          # Disable visual tunnel pipelines
MaxAuthTries 3            # Drop brute-forcing attempts
```
Restart the daemon with `sudo systemctl restart ssh`.

#### Step 2: Establish UFW Firewall Rules
Restrict all ingress, permitting specific exceptions:
```bash
ufw default deny incoming
ufw default allow outgoing
ufw allow 2222/tcp        # Permitted SSH tunnel
ufw allow 80/tcp          # Standard HTTP server
ufw allow 443/tcp         # TLS/SSL server
ufw enable
```

#### Step 3: Enforce System-Update Automations
Configure automated safety updates using the `unattended-upgrades` service to patch critical kernel vulnerabilities overnight.

#### Step 4: Install Fail2Ban Intrusion Prevention
Enable automatic firewall blocking on suspicious log activity (such as multiples of dropped authentication frames).
