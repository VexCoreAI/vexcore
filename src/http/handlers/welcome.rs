use laravel::inertia::{self, Page, props};

use crate::models::Product;

pub async fn show() -> laravel::Result<Page> {
    let mut products = Vec::with_capacity(2);
    for slug in ["vexview", "vexlog"] {
        if let Some(product) = Product::query().filter(Product::slug.eq(slug)).first().await? {
            products.push(product);
        }
    }

    Ok(inertia::render(
        "Welcome",
        props! {
            products => products,
        },
    ))
}
