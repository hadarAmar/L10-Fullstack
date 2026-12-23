# System Architecture
```mermaid
flowchart TD
    A[Browser] --> B[Cloudflare Pages]
    B --> A
    A -->|HTTP GET| C[Cloudflare Worker]
    C -->|JSON Response| A
    D[Public Browser] --> E[Cloudflare Tunnel]
    E --> F[Local Python Server]
    F --> G[hello.html]
```
