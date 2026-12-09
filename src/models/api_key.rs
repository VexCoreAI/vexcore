use laravel::auth::policy;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model]
pub struct ApiKey {
    pub id: u64,
    pub user_id: u64,
    pub name: String,
    pub token_prefix: String,
    #[serde(skip)]
    pub token_hash: String,
    pub last_used_at: Option<Timestamp>,
    pub expires_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
}

pub struct ApiKeyPolicy;

#[policy]
impl ApiKeyPolicy {
    pub fn delete(user: &User, key: &ApiKey) -> bool {
        user.is_admin() || user.id == key.user_id
    }
}

#[factory(ApiKey)]
pub struct ApiKeyFactory;

impl ApiKeyFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<ApiKey> {
        create!(ApiKey {
            user_id: 1u64,
            name: fake.words(2),
            token_prefix: "vx_test_",
            token_hash: fake.uuid().to_string(),
        })
    }
}
