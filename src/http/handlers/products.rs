use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::Product;

pub async fn show(Params(slug): Params<String>) -> laravel::Result<Page> {
    let product = Product::query()
        .filter(Product::slug.eq(&slug))
        .first_or_fail()
        .await?;

    Ok(inertia::render("Products/Show", props! { product }))
}
