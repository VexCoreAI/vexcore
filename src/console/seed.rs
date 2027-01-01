use laravel::console::{Console, command};
use laravel::model::create;

use crate::models::{Post, Product, Service, User};

/// Seed initial VexCoreAI showcase data and optional admin user.
#[command("vexcore:seed")]
pub async fn seed(
    /// Admin email to create if it does not exist.
    #[arg(long)]
    email: Option<String>,
    /// Admin display name.
    #[arg(long, default_value = "VexCore Admin")]
    name: String,
    console: &mut Console,
) -> laravel::Result<()> {
    seed_products(console).await?;
    seed_posts(console).await?;
    seed_services(console).await?;

    if let Some(email) = email {
        let existing = User::query().filter(User::email.eq(&email)).first().await?;
        if existing.is_none() {
            let password = console
                .password("Admin password")
                .required(true)
                .validate(|password: &String| {
                    if password.len() >= 12 {
                        Ok(())
                    } else {
                        Err("Use at least 12 characters.")
                    }
                })
                .await?;

            create!(User {
                name: &name,
                email: &email,
                role: "admin",
                email_verified_at: Some(laravel::now()),
                password: password.as_str(),
            })
            .await?;
            console.success(format!("Created admin user `{email}`."));
        } else {
            console.info(format!("Admin user `{email}` already exists."));
        }
    }

    Ok(())
}

async fn seed_products(console: &mut Console) -> laravel::Result<()> {
    if Product::query().count().await? > 0 {
        return Ok(());
    }

    create!(Product {
        slug: "vexview",
        name: "VexView",
        tagline: "Inspect RouterOS neighbors and interface links in one view.",
        description: "VexView maps MNDP and LLDP neighbor relationships and interface data into an inspectable topology for MikroTik and RouterOS networks.",
        status: "active",
        category: "networking",
        repo_url: Some("https://github.com/aderamdani/CoreView"),
        demo_url: Some("https://vexcore.ai.id/products/vexview"),
        stack: Some("TypeScript, React, RouterOS API"),
        is_featured: true,
        sort_order: 1,
    })
    .await?;

    create!(Product {
        slug: "vexlab",
        name: "VexLab",
        tagline: "Self-hosted homelab infrastructure & agent runtime.",
        description: "Production homelab stack running on Proxmox VE, Docker VM, Tailscale mesh, and Cloudflare Tunnel ingress with automated backups.",
        status: "active",
        category: "infrastructure",
        repo_url: Some("https://github.com/VexCoreAI/vexlab"),
        demo_url: None::<String>,
        stack: Some("Proxmox VE, Docker, Tailscale, Cloudflare Tunnel"),
        is_featured: true,
        sort_order: 2,
    })
    .await?;

    create!(Product {
        slug: "vexos",
        name: "VexOS",
        tagline: "Unified homelab service catalog & operations hub.",
        description: "Centralized control plane and service directory connecting internal AI gateways, automation, and monitoring tools.",
        status: "active",
        category: "operations",
        repo_url: None::<String>,
        demo_url: Some("https://os.vexcore.ai.id"),
        stack: Some("Rust, React, Tailscale"),
        is_featured: false,
        sort_order: 3,
    })
    .await?;

    console.success("Seeded initial products.");
    Ok(())
}

async fn seed_posts(console: &mut Console) -> laravel::Result<()> {
    if Post::query().count().await? > 0 {
        return Ok(());
    }

    create!(Post {
        user_id: None::<u64>,
        slug: "vexcore-platform-reboot",
        title: "VexView initial release",
        summary: "The first public release maps RouterOS neighbor discovery and interface data into an inspectable topology.",
        body: "VexView brings discovered devices, their links, and interface details into one view for MikroTik and RouterOS network operators.",
        tag: "release",
        published_at: Some(laravel::now()),
    })
    .await?;

    console.success("Seeded initial changelog post.");
    Ok(())
}

async fn seed_services(console: &mut Console) -> laravel::Result<()> {
    if Service::query().count().await? > 0 {
        return Ok(());
    }

    let entries = [
        (
            "vexcore",
            "VexCoreAI",
            "docker",
            "http://100.64.1.100:4180",
            Some("https://vexcore.ai.id"),
            "platform",
        ),
        (
            "vexos",
            "VexOS",
            "docker",
            "http://100.64.1.100:4179",
            Some("https://os.vexcore.ai.id"),
            "operations",
        ),
        (
            "hermes",
            "Hermes Agent",
            "hermes",
            "http://100.64.2.101:9119",
            Some("https://hm.vexcore.ai.id"),
            "agents",
        ),
        (
            "openclaw",
            "OpenClaw",
            "openclaw",
            "http://100.64.2.102:18789",
            Some("https://oc.vexcore.ai.id"),
            "agents",
        ),
        (
            "9router",
            "9Router Gateway",
            "docker",
            "http://100.64.1.100:20128",
            Some("https://gw.vexcore.ai.id"),
            "gateway",
        ),
        (
            "pmm",
            "ProxMenux Monitor",
            "pve",
            "http://100.64.0.1:8008",
            Some("https://pmm.vexcore.ai.id"),
            "monitoring",
        ),
    ];

    for (slug, name, host, endpoint_url, public_url, category) in entries {
        create!(Service {
            slug,
            name,
            host,
            endpoint_url,
            public_url,
            category,
            status: "active",
            notes: None::<String>,
        })
        .await?;
    }

    console.success("Seeded initial services.");
    Ok(())
}
