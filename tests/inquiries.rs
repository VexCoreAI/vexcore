use app::models::Inquiry;
use laravel::testing::prelude::*;

#[laravel::test]
async fn visitors_can_submit_an_inquiry(app: Application) {
    let response = app
        .post("/inquiries")
        .form([
            ("name", "Ade Ramdani"),
            ("email", "ADE@EXAMPLE.COM"),
            ("subject", "VexView deployment"),
            ("message", "Interested in RouterOS topology mapping."),
        ])
        .await;

    response.assert_redirect_to("/#contact");

    let inquiry = Inquiry::query()
        .filter(Inquiry::email.eq("ade@example.com"))
        .first()
        .await
        .unwrap()
        .expect("inquiry should be stored");

    assert_eq!(inquiry.name, "Ade Ramdani");
    assert_eq!(inquiry.status, "unread");
}

#[laravel::test]
async fn inquiry_submission_requires_valid_fields(app: Application) {
    let response = app
        .post("/inquiries")
        .form([
            ("name", ""),
            ("email", "not-an-email"),
            ("subject", ""),
            ("message", ""),
        ])
        .await;

    response.assert_invalid(&["name", "email", "subject", "message"]);
}
