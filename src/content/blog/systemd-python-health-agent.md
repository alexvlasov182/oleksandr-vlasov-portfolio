---
title: 'Running a Python Health Agent with systemd'
publishDate: 2026-12-10
tags:
  - linux
  - rhel
  - systemd
  - python
description: 'How a small psutil-based health agent was moved into /opt and managed as a dedicated systemd service in a RHEL lab.'
draft: false
---

## The goal

For a Linux infrastructure lab, I wanted a small Python process that collects basic resource
metrics and runs under systemd instead of being started manually in a terminal.

## Application layout

The agent uses `psutil` inside a Python virtual environment. The application was placed under:

```text
/opt/robot-agent
```

This keeps the service files separate from a user's home directory and gives the application a
clear system-level location.

## Service management

The `robot-health-agent.service` unit runs the agent as the dedicated `redhat` user and is
configured to restart automatically if the process exits. This provides practice with service
users, executable paths, virtual environments and systemd journal inspection.

## SELinux troubleshooting

The first location used for the application caused an SELinux access denial because the files
had a home-directory context. Moving the application to `/opt/robot-agent` and checking the
resulting behaviour helped me understand why SELinux file contexts matter to services.

The important lesson was not to disable SELinux to make the application run, but to investigate
the denial and choose an appropriate application location and access model.

## Verification

I checked the service state and journal output and confirmed that the agent was producing CPU,
memory and disk metrics. The next iteration will add more structured output and integrate the
agent with a monitoring stack after that part of the lab is implemented.
