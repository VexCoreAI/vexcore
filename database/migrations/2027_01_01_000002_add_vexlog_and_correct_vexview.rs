use laravel::db;
use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    let post_slug = "vexcore-platform-reboot";
    let old_post_title = "VexView initial release";
    let old_post_summary = "The first public release maps RouterOS neighbor discovery and interface data into an inspectable topology.";
    let old_post_body = "VexView brings discovered devices, their links, and interface details into one view for MikroTik and RouterOS network operators.";
    let post_title = "VexView initial release";
    let post_summary = "VexView reads MikroTik RouterOS .rsc and .txt exports in the browser and presents their configuration sections in an interactive dashboard.";
    let post_body = "VexView parses a RouterOS export locally in the browser, then organizes interface, IP, firewall, VPN, QoS, and system configuration for inspection.";

    db::query!(
        tx,
        "UPDATE posts SET title = {post_title}, summary = {post_summary}, body = {post_body}
         WHERE slug = {post_slug} AND title = {old_post_title} AND summary = {old_post_summary} AND body = {old_post_body}"
    )
    .update()
    .await?;

    let old_tagline = "Inspect RouterOS neighbors and interface links in one view.";
    let old_description = "VexView maps MNDP and LLDP neighbor relationships and interface data into an inspectable topology for MikroTik and RouterOS networks.";
    let tagline = "Read a RouterOS export as a structured dashboard.";
    let description = "Upload a .rsc or .txt export to inspect RouterOS configuration sections in an interactive dashboard. Parsing runs in the browser, so the export is not sent to a server.";
    let old_repo_url = "https://github.com/aderamdani/CoreView";
    let repo_url = "https://github.com/kangtikung/CoreView";
    let old_demo_url = "https://vexcore.ai.id/products/vexview";
    let old_stack = "TypeScript, React, RouterOS API";
    let stack = "React, Vite, ReactFlow, Dagre";

    db::query!(
        tx,
        "UPDATE products
         SET tagline = {tagline}, description = {description},
             repo_url = CASE WHEN repo_url = {old_repo_url} THEN {repo_url} ELSE repo_url END,
             demo_url = CASE WHEN demo_url = {old_demo_url} THEN NULL ELSE demo_url END,
             stack = CASE WHEN stack = {old_stack} THEN {stack} ELSE stack END
         WHERE slug = 'vexview' AND tagline = {old_tagline} AND description = {old_description}"
    )
    .update()
    .await?;

    let slug = "vexlog";
    let name = "VexLog";
    let tagline = "Collect RouterOS syslog and audit configuration changes.";
    let description = "Receive MikroTik syslog over UDP or TCP, inspect configuration changes and login sessions, and forward selected alerts to connected services.";
    let status = "active";
    let category = "networking";
    let repo_url = "https://github.com/VexCoreAI/vexlog";
    let stack = "Rust, Laravel for Rust, React, TypeScript, PostgreSQL";
    let is_featured = true;
    let sort_order = 2;

    db::query!(
        tx,
        "INSERT INTO products (slug, name, tagline, description, status, category, repo_url, demo_url, stack, is_featured, sort_order, created_at, updated_at)
         SELECT {slug}, {name}, {tagline}, {description}, {status}, {category}, {repo_url}, NULL, {stack}, {is_featured}, {sort_order}, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
         WHERE NOT EXISTS (SELECT 1 FROM products WHERE slug = {slug})"
    )
    .insert()
    .await?;

    Ok(())
}
