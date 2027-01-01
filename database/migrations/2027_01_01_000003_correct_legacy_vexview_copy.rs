use laravel::db;
use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    let old_tagline = "MikroTik & RouterOS network topology dashboard.";
    let old_description = "Interactive network topology visualization, interface telemetry, and RouterOS inventory mapping rebranded for the VexCoreAI ecosystem.";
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

    Ok(())
}
