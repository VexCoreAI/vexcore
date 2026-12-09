use laravel::auth::policy;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct Service {
    pub id: u64,
    pub slug: String,
    pub name: String,
    pub host: String,
    pub endpoint_url: String,
    pub public_url: Option<String>,
    #[default]
    pub category: String,
    #[default]
    pub status: String,
    pub notes: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

pub struct ServicePolicy;

#[policy]
impl ServicePolicy {
    pub fn manage(user: &User) -> bool {
        user.is_admin()
    }
}

#[factory(Service)]
pub struct ServiceFactory;

impl ServiceFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Service> {
        create!(Service {
            slug: fake.unique().slug(),
            name: fake.words(2),
            host: "docker",
            endpoint_url: "http://100.64.1.100:8000",
        })
    }
}
