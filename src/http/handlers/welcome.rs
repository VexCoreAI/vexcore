use laravel::inertia::{self, Page, props};

use crate::models::{Post, Product};

pub async fn show() -> laravel::Result<Page> {
    let products = Product::query()
        .filter(Product::slug.eq("vexview"))
        .order_by(Product::sort_order.asc())
        .order_by(Product::id.asc())
        .get()
        .await?;

    let posts = Post::query()
        .filter(Post::published_at.is_not_null())
        .order_by(Post::published_at.desc())
        .order_by(Post::id.desc())
        .limit(5)
        .get()
        .await?;

    Ok(inertia::render(
        "Welcome",
        props! {
            products => products,
            posts => posts,
        },
    ))
}
