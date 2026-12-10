---
title: 'Robot Payment API'
description: 'A containerized API project using FastAPI, PostgreSQL and automated tests to model payment workflows for robot terminals.'
tech:
  - Python
  - FastAPI
  - Pydantic
  - PostgreSQL
  - Docker
  - pytest
order: 2
publishDate: 2026-12-10
---

## Overview

Robot Payment API is a software project that models a backend API for payment workflows associated
with robot terminals. It was built to practise API design, data validation, persistence and
automated testing in a service-oriented application.

## Implementation

The application uses FastAPI and Pydantic for the API layer and request/response validation.
PostgreSQL provides relational data storage, while Docker is used to package the application
environment.

Automated tests are written with pytest. The project includes approximately 22 tests covering
the implemented API behaviour.

## What this demonstrates

- Building a Python API with FastAPI.
- Defining and validating data models with Pydantic.
- Integrating an application with PostgreSQL.
- Running the service in a Docker-based environment.
- Using automated tests to check application behaviour.

## Scope

This is a personal engineering project. It demonstrates development and testing practice; it is
not presented as a deployed commercial payment platform.
