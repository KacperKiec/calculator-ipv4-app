# IPv4 Calculator

A web application for performing IPv4 addressing and subnetting calculations. It provides tools for determining network and broadcast addresses, as well as dividing networks into subnets based on host or subnet requirements.

## Features

- **Network Address Calculation** – Calculate the network address from an IPv4 address and subnet mask.
- **Broadcast Address Calculation** – Determine the broadcast address for a given network.
- **Subnetting by Network Count** – Divide an address range into a specified number of subnets.
- **Subnetting by Host Count** – Calculate subnets based on the required number of hosts.
- **Variable-Length Subnetting** – Generate subnets with different mask lengths based on individual host requirements.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | Angular 18, TypeScript, HTML, CSS |
| Backend | Java 21, Spring Boot 3 |
| Containerization | Docker, Docker Compose |

## Architecture

The application consists of two main components:

- **Client** – Angular frontend responsible for user input, selecting calculation modes, and displaying results.
- **Server** – Spring Boot backend responsible for performing IPv4 addressing and subnetting calculations.

The frontend communicates with the backend through HTTP requests.

## Getting Started

### Prerequisites

- Docker and Docker Compose

### Run with Docker Compose

Clone the repository:

```bash
git clone https://github.com/KacperKiec/calculator-ipv4-app.git
cd calculator-ipv4-app
```

Start the application:

```bash
docker compose up --build
```

The app will be available at `http://localhost:4200`.
