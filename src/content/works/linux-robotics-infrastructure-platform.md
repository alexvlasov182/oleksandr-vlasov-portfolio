---
title: 'Linux Robotics Infrastructure Platform'
description: 'A KVM-based Linux lab built around RHEL administration, secure remote access, system services and a Python health-monitoring agent.'
tech:
  - RHEL 10
  - openSUSE
  - KVM / libvirt
  - SSH
  - systemd
  - SELinux
  - firewalld
  - Python
order: 1
publishDate: 2026-12-10
---

## Overview

This project is a practical Linux infrastructure lab designed to develop and demonstrate the
operational skills used to support reliable technical and robotics environments. The lab runs
on an openSUSE host and uses KVM/libvirt to provide a dedicated RHEL 10 virtual machine.

It is a personal learning environment, not a production deployment.

## Environment

- **Host:** openSUSE Tumbleweed on a laptop.
- **Virtualization:** KVM/QEMU managed with libvirt.
- **Guest:** RHEL 10.3 virtual machine.
- **Network:** libvirt virtual networking, with SSH access from the host and a separate client machine.

## Administration and security

The RHEL guest is configured with SELinux in enforcing mode and firewalld active. SSH access was
hardened to use public-key authentication, with password and keyboard-interactive authentication
disabled. The configuration was verified by testing both successful key-based access and rejected
password authentication.

These tasks provide hands-on practice with service configuration, access control, network
troubleshooting and security-conscious system administration.

## System service and monitoring agent

A small Python health agent uses `psutil` to collect host resource information, including CPU,
memory and disk metrics. It runs from a virtual environment under `/opt/robot-agent` and is
managed by the `robot-health-agent.service` systemd unit.

The service runs as a dedicated unprivileged user and is configured to restart automatically.
Moving the application out of a home directory also provided practical experience investigating
and resolving an SELinux file-context access issue.

## What this demonstrates

- Building and operating a Linux virtual machine with KVM/libvirt.
- Configuring and validating SSH public-key access.
- Working with SELinux and firewalld rather than disabling security controls.
- Creating and troubleshooting a systemd-managed Python service.
- Reading service logs and validating runtime behaviour.
- Documenting infrastructure changes in a version-controlled project.

## Next steps

The lab will continue to evolve with configuration management, container workloads, monitoring
and more repeatable infrastructure provisioning as those capabilities are implemented and tested.
