use laravel::auth::policy;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct Product {
    pub id: u64,
    pub slug: String,
    pub name: String,
    pub tagline: String,
    pub description: String,
    #[default]
    pub status: String,
    #[default]
    pub category: String,
    pub repo_url: Option<String>,
    pub demo_url: Option<String>,
    pub stack: Option<String>,
    #[default]
    pub is_featured: bool,
    #[default]
    pub sort_order: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

pub struct ProductPolicy;

#[policy]
impl ProductPolicy {
    pub fn manage(user: &User) -> bool {
        user.is_admin()
    }
}

#[factory(Product)]
pub struct ProductFactory;

impl ProductFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Product> {
        create!(Product {
            slug: fake.unique().slug(),
            name: fake.words(2),
            tagline: fake.sentence(),
            description: fake.paragraph(),
            status: "active",
            category: "infrastructure",
        })
    }
}
