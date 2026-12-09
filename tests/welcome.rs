use app::models::{Post, Product};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_welcome_page_renders_only_vexview_product_and_posts(app: Application) {
    create!(Product {
        slug: "vexview",
        name: "VexView",
        tagline: "MikroTik & RouterOS network topology dashboard.",
        description: "Network topology visualization.",
    })
    .await
    .unwrap();
    create!(Product {
        slug: "vexlab",
        name: "VexLab",
        tagline: "Homelab runtime.",
        description: "Homelab stack.",
    })
    .await
    .unwrap();
    Post::factory().count(1).create().await.unwrap();

    let response = app.get("/").await;
    response.assert_ok();
    response
        .assert_inertia()
        .component("Welcome")
        .has_count("products", 1)
        .equals("products.0.slug", "vexview")
        .has_count("posts", 1);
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
