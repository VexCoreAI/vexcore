use laravel::db;
use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    let slug = "vexcore-platform-reboot";
    let old_title = "VexCore Launch and VexView Showcase";
    let old_summary = "Launched the VexCore platform and published VexView as our first AI-assisted network topology tool for MikroTik and RouterOS.";
    let old_body = "VexCore now hosts our AI-assisted network tooling suite. VexView is the first release, providing RouterOS topology mapping, neighbor discovery, and live interface visibility.";
    let title = "VexView initial release";
    let summary = "The first public release maps RouterOS neighbor discovery and interface data into an inspectable topology.";
    let body = "VexView brings discovered devices, their links, and interface details into one view for MikroTik and RouterOS network operators.";

    db::query!(
        tx,
        "UPDATE posts SET title = {title}, summary = {summary}, body = {body}
         WHERE slug = {slug} AND title = {old_title} AND summary = {old_summary} AND body = {old_body}"
    )
    .update()
    .await?;

    let old_tagline = "MikroTik & RouterOS network topology dashboard.";
    let old_description = "Interactive network topology visualization, interface telemetry, and RouterOS inventory mapping built for VexCore.";
    let tagline = "Inspect RouterOS neighbors and interface links in one view.";
    let description = "VexView maps MNDP and LLDP neighbor relationships and interface data into an inspectable topology for MikroTik and RouterOS networks.";

    db::query!(
        tx,
        "UPDATE products SET tagline = {tagline}, description = {description}
         WHERE slug = 'vexview' AND tagline = {old_tagline} AND description = {old_description}"
    )
    .update()
    .await?;

    Ok(())
}
