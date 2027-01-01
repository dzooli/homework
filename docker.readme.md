# Docker Integration

[← Back to Project README](README.md)

## Overview

Docker is a containerisation platform capable to run multiple light-weight, customisable and reusable container images on a single machine. It uses a shared single kernel (usually a Linux kernel) and handles each container as a regular process(es).

Multiple pre-built images are exists for different purposes and the main advantage is the reusability of these images, separation of dependencies, scalability (using a container orchestration platform or Docker Swarm). With Docker images one is able to create a container image and others are able to run the same setup, environment and other dependencies exactly as built on the builder's machine (with same architecture as the image's target).

For storing these images, multiple solutions are in place (Docker Registry (on-prem), GitHub Container Registry (ghcr.io), Docker Hub, Google Artifact Registry, Azure Container Registry) but basically all of them are with OCI Distribution Specification (an open specification to interact with these registry implementations) and provide a HTTP API for remote access.

## QA Benefits

Docker images package software and its dependencies, helping QA engineers run a repeatable test environment on local or remote machines.

## Working With Docker

As the container image definition file is a simple YAML file, setting up one working container is relatively easy as you can see in the provided [Dockerfile](Dockerfile). You are able to run the e2e test suite with the following commands afer installation of Docker Desktop (on Windows) or another Docker implementation depending on your host OS. You need to execute the commands below from the repository root.

**Building** the image:

```bash
docker build -t homework:latest .
```

### Test Execution

For **Git Bash** under Windows, use:

```bash
MSYS_NO_PATHCONV=1 docker run --rm --init --ipc=host  -v ./test-results:/test-results -v ./playwright-report:/playwright-report homework npm run test-e2e
```

For **Command Prompt (`cmd.exe`)**, use:

```bat
docker run --rm --init --ipc=host -v "%cd%\test-results:/test-results" -v "%cd%\playwright-report:/playwright-report" homework npm run test-e2e
```

### Results

Then the test results should be visible from the host OS's `test-results` and `playwright-report` directories but the JUnit results will be discarded with the container.
