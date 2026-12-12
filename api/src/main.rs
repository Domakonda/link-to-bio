mod profile;
mod routes;

use std::{env, io};

use tokio::net::TcpListener;

#[tokio::main]
async fn main() -> io::Result<()> {
    let addr = env::var("API_ADDR").unwrap_or_else(|_| "127.0.0.1:8083".to_owned());
    let listener = TcpListener::bind(&addr).await?;
    println!("api listening on http://{}", listener.local_addr()?);
    axum::serve(listener, routes::router()).await
}
