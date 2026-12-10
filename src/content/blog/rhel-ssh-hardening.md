---
title: 'Hardening SSH Access on a RHEL 10 Lab VM'
publishDate: 2026-12-10
tags:
  - linux
  - rhel
  - ssh
  - security
description: 'Notes from configuring key-based SSH access and verifying that password authentication is disabled on a personal RHEL lab system.'
draft: false
---

## Context

As part of a personal RHEL 10.3 lab, I configured remote administration from a separate machine.
The goal was to use SSH public-key authentication and remove password-based login paths.

## Configuration

The SSH hardening settings were placed in a dedicated drop-in file:

```text
/etc/ssh/sshd_config.d/00-ssh-hardening.conf
```

The configuration disables password and keyboard-interactive authentication while keeping
public-key authentication enabled:

```sshconfig
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
```

## Verification

I tested the configuration rather than treating a successful service reload as proof that it
worked. Public-key login succeeded, while password authentication was rejected.

## What I learned

This exercise reinforced a useful administration habit: make a narrowly scoped configuration
change, validate the effective behaviour from a client, and retain a clear record of what was
changed. The lab keeps SELinux enforcing and firewalld active rather than disabling security
controls to work around configuration issues.
