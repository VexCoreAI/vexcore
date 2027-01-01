use laravel::auth::Authenticated;
use laravel::auth::Authorizable;
use laravel::inertia::{self, Page, props};

use crate::models::{AdminPolicy, ApiKey, Inquiry, Post, Product, Service, User};

#[laravel::auth::page(home)]
pub async fn show(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    user.authorize(AdminPolicy::view_dashboard, ()).await?;

    let products_count = Product::query().count().await?;
    let posts_count = Post::query().count().await?;
    let unread_inquiries = Inquiry::query().filter(Inquiry::status.eq("unread")).count().await?;
    let services_count = Service::query().count().await?;
    let api_keys_count = ApiKey::query().filter(ApiKey::user_id.eq(user.id)).count().await?;

    let products = Product::query()
        .order_by(Product::sort_order.asc())
        .order_by(Product::id.asc())
        .get()
        .await?;

    let services = Service::query().order_by(Service::name.asc()).get().await?;

    let inquiries = Inquiry::query()
        .order_by(Inquiry::created_at.desc())
        .order_by(Inquiry::id.desc())
        .limit(10)
        .get()
        .await?;

    Ok(inertia::render(
        "Dashboard/Index",
        props! {
            stats => props! {
                products => products_count,
                posts => posts_count,
                unreadInquiries => unread_inquiries,
                services => services_count,
                apiKeys => api_keys_count,
            },
            products => products,
            services => services,
            inquiries => inquiries,
        },
    ))
}
