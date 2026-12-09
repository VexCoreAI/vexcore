use laravel::auth::policy;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct Inquiry {
    pub id: u64,
    pub name: String,
    pub email: String,
    pub subject: String,
    pub message: String,
    #[default]
    pub status: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

pub struct InquiryPolicy;

#[policy]
impl InquiryPolicy {
    pub fn manage(user: &User) -> bool {
        user.is_admin()
    }
}

#[factory(Inquiry)]
pub struct InquiryFactory;

impl InquiryFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Inquiry> {
        create!(Inquiry {
            name: fake.name(),
            email: fake.email(),
            subject: fake.sentence(),
            message: fake.paragraph(),
        })
    }
}
