use laravel::testing::prelude::*;

#[laravel::test]
async fn the_welcome_page_renders(app: Application) {
    let response = app.get("/").await;
    response.assert_ok();
    response
        .assert_inertia()
        .component("Welcome")
        .equals("repoUrl", "https://github.com/VexCoreAI/vexlab")
        .has_count("components", 4);
}
