# RIFT: Rapid Intelligent Flood Tracking

A Progressive Web App (PWA) designed to help communities track flood status, receive local alerts, and study historical flood data to plan for the future. Built with Vue 3, Vite, Tailwind CSS, and Pinia.

## Tasks Implemented
1. **Simple**: Check the flood status in your area (Color-coded: Green = Safe, Yellow = Warning, Red = Danger).
2. **Medium**: Get local alerts and know what to do (Shelter locations, safe routes, and 4-step action plans).
3. **Complex**: Study past floods to plan for the community (Historical data charts, peak details, and planning summaries).

## Heuristic Evaluation Matrix

| Issue ID | Heuristic(s) Violated | Severity | Problem Description | Recommended Fix |
| :--- | :--- | :---: | :--- | :--- |
| **T2-4: Safe Route Steps** | Error Prevention; Match between System and Real World | **4** | Step 3 is a hazard ("Avoid: flooded road") but numbered like a path step. Step 2 directs users past a FULL shelter. High risk of confusion under stress. | Number only actual path steps. Move hazards to a separate red "Avoid" box. Add directional cues or a mini-map. |
| **C-2: Council Update Form** | Error Prevention; Consistency and Standards | **3** | Unselected tiles use colored outlines, making "Warning" hard to distinguish. "Send update" broadcasts immediately without a preview/confirmation step. | Use neutral borders for unselected tiles. Use tinted fill + checkmark for selected state. Add a "Preview & Confirm" screen before broadcasting. |
| **T2-5/6/7: Report Flow** | Flexibility & Efficiency of Use; Aesthetic & Minimalist Design | **2-3** | Redundant "Send report" and "Skip details and send" buttons. Extra "Next" step for optional details. Confirmation screen mixes "Saved", "Sent", and "Confirmed" states. | Consolidate to one "Send" button. Make "Add details" a secondary optional action. Clarify confirmation states (Saved → Sent → Confirmed). |

## Setup

### Local Development

Install and Run NPM
```bash
npm install
npm run dev
```

### Docker

#### Installing Docker Compose (Ubuntu)

Removing conflicting packages
```bash
sudo apt remove docker.io docker-compose docker-compose-v2 docker-doc docker-buildx podman-docker containerd runc
```

Installing Docker's GPG key
```bash
sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

Adding Docker repo
```bash
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
```

Installing Docker Engine and Compose
```bash
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Starting Docker Service
```bash
sudo service docker start
```

Giving Docker user sudo
```bash
sudo usermod -aG docker $USER
```

Applying group change
```bash
newgrp docker
```

Verify
```bash
docker --version
docker compose version
docker run hello-world
```

#### Setup

Clone repo
```bash
git clone https://github.com/ZalainSp/HCI-SPP8.git
```

Build Docker Image
```bash
docker compose up --build
```

### Hosting WebApp using Cloudflared service

Download the latest Linux AMD64 package
```bash
curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
```

Install it
```bash
sudo dpkg -i cloudflared.deb

cloudflared tunnel --url http://localhost:8080
```

Point it to webapp port
```bash
cloudflared tunnel --url http://localhost:8080
```