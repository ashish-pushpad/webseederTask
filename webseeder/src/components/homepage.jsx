function Home() {
  return (
    <div>

      <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
        <a className="navbar-brand fw-bold" href="/">MemeZone</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="/">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="/shop">Shop</a></li>
            <li className="nav-item"><a className="nav-link" href="/about">About</a></li>
            <li className="nav-item"><a className="nav-link" href="/contact">Contact</a></li>
            <li className="nav-item">
              <a className="btn btn-primary ms-2" href="/cart">
                <i className="fas fa-shopping-cart"></i> Cart
              </a>
            </li>
          </ul>
        </div>
      </nav>


      <header className="bg-dark text-white text-center py-5" style={{ background: "url('https://picsum.photos/1200/400?random') center/cover", minHeight: "400px" }}>
        <div className="container">
          <h1 className="fw-bold">Welcome to ShopMate</h1>
          <p className="lead">Your one-stop shop for fashion, gadgets, and more!</p>
          <a href="/shop" className="btn btn-primary btn-lg mt-3">Shop Now</a>
        </div>
      </header>


      <section className="container my-5">
        <h2 className="text-center mb-4">Featured Products</h2>
        <div className="row">
          {[1, 2, 3, 4].map((item) => (
            <div className="col-md-3 mb-4" key={item}>
              <div className="card h-100 shadow-sm">
                <img src={`https://picsum.photos/200/200?random=${item}`} className="card-img-top" alt="Product" />
                <div className="card-body text-center">
                  <h5 className="card-title">Product {item}</h5>
                  <p className="card-text">$ {(item * 25).toFixed(2)}</p>
                  <button className="btn btn-outline-primary">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-light text-center py-3 mt-5">
        <p className="mb-0">&copy; {new Date().getFullYear()} ShopMate. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
