use laravel::inertia::{self, Page, props};
use serde::Serialize;

#[derive(Serialize)]
struct StackComponent {
    id: &'static str,
    name: &'static str,
    role: &'static str,
    filename: &'static str,
    language: &'static str,
    snippet: &'static str,
}

pub async fn show() -> Page {
    let components = vec![
        StackComponent {
            id: "ssh",
            name: "SSH",
            role: "Remote shell access and key-authenticated node management.",
            filename: "ssh-access.sh",
            language: "bash",
            snippet: "git clone https://github.com/VexCoreAI/vexlab.git\ncd vexlab\n# Connect to a homelab node over SSH\nssh <user>@<node-host>",
        },
        StackComponent {
            id: "pve",
            name: "PVE",
            role: "Proxmox Virtual Environment hypervisor host for VMs and containers.",
            filename: "pve-node.sh",
            language: "bash",
            snippet: "# Inspect PVE guests on the homelab host\nqm list\npct list",
        },
        StackComponent {
            id: "docker",
            name: "Docker",
            role: "Containerized services and reproducible Compose stacks.",
            filename: "docker-stack.sh",
            language: "bash",
            snippet: "# Check running Compose services\ndocker compose ps\ndocker compose logs --tail=50",
        },
        StackComponent {
            id: "hermes",
            name: "Hermes",
            role: "Agent runtime and automation service running inside the lab.",
            filename: "hermes-service.sh",
            language: "bash",
            snippet: "# Inspect Hermes container status\nssh <user>@<pve-host> \"pct status <ct-id>\"",
        },
    ];

    inertia::render(
        "Welcome",
        props! {
            repoUrl => "https://github.com/VexCoreAI/vexlab",
            components => components,
        },
    )
}
