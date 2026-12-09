use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("products", |table| {
            table.id();
            table.string("slug").unique();
            table.string("name");
            table.string("tagline");
            table.text("description");
            table.string("status").default("active");
            table.string("category").default("infrastructure");
            table.string("repo_url").nullable();
            table.string("demo_url").nullable();
            table.string("stack").nullable();
            table.boolean("is_featured").default(false);
            table.integer("sort_order").default(0);
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("posts", |table| {
            table.id();
            table.foreign_id("user_id").nullable().constrained().null_on_delete();
            table.string("slug").unique();
            table.string("title");
            table.string("summary");
            table.text("body");
            table.string("tag").default("changelog");
            table.timestamp("published_at").nullable().index();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("inquiries", |table| {
            table.id();
            table.string("name");
            table.string("email");
            table.string("subject");
            table.text("message");
            table.string("status").default("unread");
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("services", |table| {
            table.id();
            table.string("slug").unique();
            table.string("name");
            table.string("host");
            table.string("endpoint_url");
            table.string("public_url").nullable();
            table.string("category").default("homelab");
            table.string("status").default("active");
            table.text("notes").nullable();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("api_keys", |table| {
            table.id();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("name");
            table.string("token_prefix");
            table.string("token_hash").unique();
            table.timestamp("last_used_at").nullable();
            table.timestamp("expires_at").nullable();
            table.timestamps();
        })
        .await
}
