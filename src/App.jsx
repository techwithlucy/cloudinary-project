import { useEffect } from "react";
import { Cloudinary } from "@cloudinary/url-gen";
import { AdvancedImage } from "@cloudinary/react";

function App() {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      html, body, #root {
        margin: 0;
        padding: 0;
        width: 100%;
        min-height: 100%;
      }
    `;
    document.head.appendChild(style);
  }, []);

  const cld = new Cloudinary({ cloud: { cloudName: "dyc80hao1" } });

  const applyTransformations = (publicId) => {
    const img = cld.image(publicId);
    img.addTransformation("c_fill,w_600,h_800");
    img.addTransformation("e_improve");
    img.addTransformation("e_saturation:30");
    img.addTransformation("e_background_removal");
    img.addTransformation(
      "e_gen_background_replace:prompt_purple_studio_photshoot_setup"
    );
    img.addTransformation(
      "l_techwithlucy-logo/fl_layer_apply,g_south_east,x_20,y_20,w_150,o_30"
    );
    img.addTransformation("f_png,q_auto");
    return img;
  };

  const products = [
    { id: 1, name: "Cloud Hoodie", size: "Small", price: "$49", img: applyTransformations("cloud-merch1") },
    { id: 2, name: "Cloud Hoodie", size: "Medium", price: "$49", img: applyTransformations("cloud-merch2") },
    { id: 3, name: "Cloud Hoodie", size: "Large", price: "$49", img: applyTransformations("cloud-merch3") },
  ];

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
        minHeight: "100vh",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <header
        style={{
          backgroundColor: "#6c63ff",
          padding: "15px 40px",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <h2 style={{ margin: 0 }}>☁️ Cloud Merch</h2>
        <nav>
          <a href="#" style={{ color: "white", margin: "0 15px", textDecoration: "none" }}>Home</a>
          <a href="#" style={{ color: "white", margin: "0 15px", textDecoration: "none" }}>Products</a>
          <a href="#" style={{ color: "white", margin: "0 15px", textDecoration: "none" }}>Contact</a>
        </nav>
      </header>

      <main style={{ width: "100%", padding: "40px 20px", textAlign: "center", boxSizing: "border-box" }}>
        <section style={{ marginBottom: "40px" }}>
          <h1 style={{ marginBottom: "10px" }}>Limited Edition Cloud Hoodie</h1>
          <p style={{ marginBottom: "20px" }}>Available in sizes S, M, and L. Stay comfy in style.</p>
          <button
            style={{
              backgroundColor: "#6c63ff",
              color: "white",
              padding: "12px 25px",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Shop Now
          </button>
        </section>

        <section>
          <h2 style={{ marginBottom: "25px" }}>Our Products</h2>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                style={{
                  width: "220px",
                  background: "white",
                  border: "1px solid #eee",
                  borderRadius: "12px",
                  padding: "15px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  textAlign: "center",
                  flexShrink: 0,
                }}
              >
                <AdvancedImage cldImg={product.img} style={{ width: "100%", borderRadius: "8px" }} />
                <h3 style={{ margin: "15px 0 5px", fontSize: "18px" }}>{product.name}</h3>
                <p style={{ margin: "0 0 8px" }}>Size: {product.size}</p>
                <p style={{ fontWeight: "bold", marginBottom: "12px" }}>{product.price}</p>
                <button
                  style={{
                    background: "#6c63ff",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    padding: "8px 16px",
                    cursor: "pointer",
                    fontSize: "14px",
                  }}
                >
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer
        style={{
          backgroundColor: "#333",
          color: "white",
          textAlign: "center",
          padding: "20px",
          marginTop: "40px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        © 2025 Cloud Merch. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
