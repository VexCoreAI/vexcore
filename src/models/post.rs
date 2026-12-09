use laravel::auth::policy;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct Post {
    pub id: u64,
    pub user_id: Option<u64>,
    pub slug: String,
    pub title: String,
    pub summary: String,
    pub body: String,
    #[default]
    pub tag: String,
    pub published_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<Option<User>>,
}

pub struct PostPolicy;

#[policy]
impl PostPolicy {
    pub fn manage(user: &User) -> bool {
        user.is_admin()
    }
}

#[factory(Post)]
pub struct PostFactory;

impl PostFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Post> {
        create!(Post {
            slug: fake.unique().slug(),
            title: fake.sentence(),
            summary: fake.sentence(),
            body: fake.paragraph(),
            tag: "changelog",
            published_at: Some(laravel::now()),
        })
    }
}
