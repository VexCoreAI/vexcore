use app::models::User;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_are_redirected_from_dashboard_to_login(app: Application) {
    let response = app.get("/dashboard").await;
    response.assert_redirect_to("/login");

    let login = app.get("/login").await;
    login.assert_ok();
    login.assert_inertia().component("Auth/Login");
}

#[laravel::test]
async fn admin_can_sign_in_view_dashboard_and_sign_out(app: Application) {
    let user = User::factory().admin().create().await.unwrap();

    let login = app
        .post("/login")
        .form([("email", user.email.as_str()), ("password", "password")])
        .await;
    login.assert_redirect_to("/dashboard");

    let dashboard = app.get("/dashboard").with_cookies_from(&login).await;
    dashboard.assert_ok();
    dashboard.assert_inertia().component("Dashboard/Index");

    let logout = app.post("/logout").with_cookies_from(&login).await;
    logout.assert_redirect_to("/");

    app.get("/dashboard")
        .with_cookies_from(&logout)
        .await
        .assert_redirect_to("/login");
}

#[laravel::test]
async fn non_admin_users_are_forbidden_from_dashboard(app: Application) {
    let user = User::factory().create().await.unwrap();

    let login = app
        .post("/login")
        .form([("email", user.email.as_str()), ("password", "password")])
        .await;
    login.assert_redirect_to("/dashboard");

    app.get("/dashboard").with_cookies_from(&login).await.assert_forbidden();
}

#[laravel::test]
async fn invalid_credentials_return_validation_error(app: Application) {
    let user = User::factory().admin().create().await.unwrap();

    let response = app
        .post("/login")
        .form([("email", user.email.as_str()), ("password", "wrong-password")])
        .await;

    response.assert_invalid(&["email"]);
}
