use app::models::Product;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_welcome_page_renders_vexview_and_vexlog_products(app: Application) {
    for (slug, name, tagline, description) in [
        (
            "vexview",
            "VexView",
            "RouterOS export dashboard.",
            "Reads RouterOS exports.",
        ),
        (
            "vexlog",
            "VexLog",
            "RouterOS syslog and audit.",
            "Collects RouterOS logs.",
        ),
        ("vexlab", "VexLab", "Homelab runtime.", "Homelab stack."),
    ] {
        if Product::query()
            .filter(Product::slug.eq(slug))
            .first()
            .await
            .unwrap()
            .is_none()
        {
            create!(Product {
                slug,
                name,
                tagline,
                description,
            })
            .await
            .unwrap();
        }
    }

    let response = app.get("/").await;
    response.assert_ok();
    response
        .assert_inertia()
        .component("Welcome")
        .has_count("products", 2)
        .equals("products.0.slug", "vexview")
        .equals("products.1.slug", "vexlog");

    let vexlog = app.get("/products/vexlog").await;
    vexlog.assert_ok();
    vexlog
        .assert_inertia()
        .component("Products/Show")
        .equals("product.slug", "vexlog");
}

#[laravel::test]
async fn product_detail_page_renders_or_returns_404(app: Application) {
    let product = Product::factory().create().await.unwrap();

    let response = app.get(format!("/products/{}", product.slug)).await;
    response.assert_ok();
    response
        .assert_inertia()
        .component("Products/Show")
        .equals("product.slug", product.slug.as_str());

    app.get("/products/does-not-exist").await.assert_not_found();
}
