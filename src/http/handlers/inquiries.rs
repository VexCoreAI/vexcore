use laravel::model::create;
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::validation::ValidRequest;

use crate::models::Inquiry;

#[laravel::input(fills = Inquiry)]
#[validate(anyone)]
pub struct StoreInquiry {
    #[validate(required, max_length(120))]
    pub name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255))]
    pub email: String,
    #[validate(required, max_length(200))]
    pub subject: String,
    #[validate(required, max_length(4000))]
    pub message: String,
}

pub async fn store(form: ValidRequest<StoreInquiry>) -> laravel::Result<Redirect> {
    let limit = Limit::per_minute(5);
    let key = format!("inquiry:{}", form.request().ip());
    rate_limit::check(&key, limit).await??;
    rate_limit::hit(&key, limit).await?;

    let (input, _) = form.into_parts();
    create!(Inquiry { ..input }).await?;

    Ok(Redirect::to("/#contact").with("status", "Inquiry received. We will follow up shortly."))
}
