/* =========================
   GLOBAL HELPERS
========================= */

const API_URL = "http://127.0.0.1:8000/api";

// Simple page redirect helper
function goTo(page) {
    window.location.href = page;
}

/* =========================
   LOGIN PAGE LOGIC
========================= */

function loginUser() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    console.log("Attempting login with:", email);
    console.log("API URL:", API_URL + "/login/");

    fetch(API_URL + "/login/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        })
        .then(res => {
            console.log("Response status:", res.status);
            return res.json();
        })
        .then(response => {
            console.log("Response data:", response);
            if (response.status === "success") {
                localStorage.setItem("user_id", response.user_id);
                localStorage.setItem("user_email", response.email);

                // Extract name from email (everything before @) or use provided name if available
                const nameFromEmail = response.email.split('@')[0];
                const userName = response.name || nameFromEmail;
                localStorage.setItem("user_name", userName);

                alert(response.message);
                console.log("Redirecting to upload.html");
                goTo("upload.html");
            } else {
                alert("Login failed: " + response.message);
            }
        })
        .catch(err => {
            console.error("Login error:", err);
            alert("Login error: " + err);
        });
}

/* =========================
   IMAGE UPLOAD PAGE
========================= */

let uploadedImages = [];

function handleFileUpload(files) {
    if (!files || files.length === 0) {
        console.log("No files selected");
        alert("No files selected");
        return;
    }

    console.log("Files received:", files.length);

    // Validate file types
    const validFiles = Array.from(files).filter(file => {
        console.log("Checking file:", file.name, "Type:", file.type);
        return file.type.startsWith('image/');
    });

    if (validFiles.length === 0) {
        console.error("No valid image files found");
        alert("Please select valid image files");
        return;
    }

    if (validFiles.length !== files.length) {
        alert("Some files are not images and will be skipped");
    }

    uploadedImages = validFiles;
    console.log("Starting file upload. Total files:", validFiles.length);

    // Store images as Base64 in localStorage
    const imageDataArray = [];
    let filesProcessed = 0;
    let filesError = 0;

    validFiles.forEach((file, index) => {
        console.log("Processing file " + (index + 1) + ":", file.name, "Size:", file.size);

        // Try to compress, but fallback to raw Base64 if compression fails
        compressImage(file, (compressedData) => {
            if (compressedData) {
                console.log("File " + (index + 1) + " compressed. Size:", compressedData.length);
                imageDataArray.push(compressedData);
            } else {
                console.warn("File " + (index + 1) + " compression failed, trying raw Base64...");
                // Fallback: store raw Base64
                const reader = new FileReader();
                reader.onload = function(e) {
                    console.log("File " + (index + 1) + " converted to Base64. Size:", e.target.result.length);
                    imageDataArray.push(e.target.result);
                    processFile();
                };
                reader.onerror = function() {
                    console.error("File " + (index + 1) + " failed to read");
                    filesError++;
                    processFile();
                };
                reader.readAsDataURL(file);
                return; // Exit early, processFile will be called in the fallback
            }

            processFile();
        });

        function processFile() {
            filesProcessed++;
            console.log("File " + (index + 1) + " processed. Progress: " + filesProcessed + "/" + validFiles.length);

            if (filesProcessed === validFiles.length) {
                console.log("All files processed. Total successful: " + imageDataArray.length + ", Failed: " + filesError);

                if (imageDataArray.length === 0) {
                    console.error("No images in array");
                    alert("Failed to process images. Please try again.");
                    return;
                }

                try {
                    const jsonData = JSON.stringify(imageDataArray);
                    console.log("JSON size before storing:", jsonData.length, "bytes");

                    localStorage.setItem("uploadedImages", jsonData);

                    const saved = localStorage.getItem("uploadedImages");
                    console.log("Successfully saved to localStorage. Stored size:", saved.length, "bytes");
                    console.log("First 100 chars:", saved.substring(0, 100));

                    const msg = imageDataArray.length + " image(s) uploaded successfully" +
                        (filesError > 0 ? " (" + filesError + " failed)" : "");
                    alert(msg);

                    // Update UI to show images uploaded
                    updateUploadUI(imageDataArray.length);
                } catch (e) {
                    console.error("LocalStorage error:", e);
                    alert("Error: " + e.message + "\nTry uploading smaller images or fewer images");
                }
            }
        }
    });
}

function updateUploadUI(count) {
    // Update the display to show how many images are uploaded
    const uploadCard = document.querySelector('.upload-card');
    if (uploadCard && count > 0) {
        uploadCard.innerHTML = '<i class="fas fa-check-circle" style="color: green; font-size: 2em;"></i><p style="color: green; font-weight: bold;">' + count + ' image(s) uploaded</p>';
    }
}

function compressImage(file, callback) {
    console.log("Starting compression for:", file.name);
    const reader = new FileReader();

    reader.onload = function(e) {
        console.log("File read successfully. Data length:", e.target.result.length);
        const img = new Image();

        img.onload = function() {
            console.log("Image loaded. Dimensions:", img.width, "x", img.height);
            try {
                // Create canvas and compress
                const canvas = document.createElement("canvas");
                const MAX_WIDTH = 800;
                const MAX_HEIGHT = 800;
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > MAX_WIDTH) {
                        height *= MAX_WIDTH / width;
                        width = MAX_WIDTH;
                    }
                } else {
                    if (height > MAX_HEIGHT) {
                        width *= MAX_HEIGHT / height;
                        height = MAX_HEIGHT;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);

                // Compress to JPEG quality 0.7
                const compressedData = canvas.toDataURL("image/jpeg", 0.7);
                console.log("Compression successful. Original:", e.target.result.length, "-> Compressed:", compressedData.length);
                callback(compressedData);
            } catch (error) {
                console.error("Canvas compression error:", error);
                callback(null);
            }
        };

        img.onerror = function(err) {
            console.error("Image loading error:", err);
            callback(null);
        };

        img.onabort = function() {
            console.error("Image loading aborted");
            callback(null);
        };

        console.log("Setting img.src to trigger load");
        img.src = e.target.result;
    };

    reader.onerror = function(err) {
        console.error("FileReader error:", err);
        callback(null);
    };

    console.log("Starting to read file as DataURL");
    reader.readAsDataURL(file);
}

function generateReport() {
    const imageData = localStorage.getItem("uploadedImages");

    if (!imageData || JSON.parse(imageData).length === 0) {
        alert("Please upload at least one image");
        return;
    }

    // For now → static AI output (as shown in PDF)
    // Later replace with Google Vision API
    localStorage.setItem("report", JSON.stringify({
        plastic: 50,
        glass: 10,
        cardboard: 25,
        metal: 75,
        trash: 15
    }));

    goTo("report.html");
}

/* =========================
   REPORT PAGE LOGIC
========================= */

function loadReport() {
    const report = JSON.parse(localStorage.getItem("report"));
    if (!report) return;

    // Update bar widths and percentages
    setBar("plastic-bar", report.plastic, "plastic-percent");
    setBar("glass-bar", report.glass, "glass-percent");
    setBar("cardboard-bar", report.cardboard, "cardboard-percent");
    setBar("metal-bar", report.metal, "metal-percent");
    setBar("trash-bar", report.trash, "trash-percent");

    // Load uploaded images
    displayUploadedImages();
}

function setBar(id, value, percentId) {
    const bar = document.getElementById(id);
    const percent = document.getElementById(percentId);
    if (bar) {
        bar.style.width = value + "%";
        bar.innerText = value + "%";
    }
    if (percent) {
        percent.innerText = value + "%";
    }
}

function displayUploadedImages() {
    const imageData = localStorage.getItem("uploadedImages");
    const mainImage = document.getElementById("mainImage");
    const noImageText = document.getElementById("noImageText");

    if (!imageData || JSON.parse(imageData).length === 0) {
        mainImage.style.display = "none";
        noImageText.style.display = "block";
        return;
    }

    const images = JSON.parse(imageData);

    // Display first image as main image
    mainImage.src = images[0];
    mainImage.style.display = "block";
    noImageText.style.display = "none";
}

/* =========================
   PICKUP PAGE (BACKEND CONNECTED)
========================= */

function bookPickup() {
    const address = document.getElementById("address").value;
    const pincode = document.getElementById("pincode").value;
    const state = document.getElementById("state").value;
    const landmark = document.getElementById("landmark").value;
    const pickup_date = document.getElementById("date").value;
    const garbageType = document.getElementById("garbageType").value;

    if (!address || !pincode || !state || !landmark || !pickup_date || !garbageType) {
        alert("Please fill all fields");
        return;
    }

    const data = {
        address: address,
        pincode: pincode,
        state: state,
        landmark: landmark,
        pickup_date: pickup_date,
        plastic_kg: 3,
        metal_kg: 1,
        glass_kg: 0.5,
        wood_kg: 0.2,
        trash_kg: 0.3
    };

    fetch(API_URL + "/pickup/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(res => res.json())
        .then(response => {
            if (response.status === "success") {
                localStorage.setItem("points", response.points || 0);

                // Store waste data for profile
                const wasteData = {
                    plastic_kg: data.plastic_kg,
                    metal_kg: data.metal_kg,
                    glass_kg: data.glass_kg,
                    wood_kg: data.wood_kg,
                    trash_kg: data.trash_kg,
                    total_kg: data.plastic_kg + data.metal_kg + data.glass_kg + data.wood_kg + data.trash_kg
                };

                // Get existing pickups or create new array
                let pickups = JSON.parse(localStorage.getItem("pickups")) || [];
                pickups.push(wasteData);
                localStorage.setItem("pickups", JSON.stringify(pickups));

                showModal();
            } else {
                alert("Pickup booking failed: " + JSON.stringify(response));
            }
        })
        .catch(err => {
            console.error(err);
            alert("Pickup booking error: " + err);
        });
}

/* =========================
   PICKUP SUCCESS POPUP
========================= */

function showModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

/* =========================
   POINTS PAGE
========================= */

function loadPoints() {
    const points = localStorage.getItem("points") || 0;
    const el = document.getElementById("points-value");
    if (el) el.innerText = points;
}

/* =========================
   PROFILE PAGE
========================= */

function loadProfile() {
    const userEmail = localStorage.getItem("user_email");
    const points = localStorage.getItem("points") || 0;

    // Get email from login
    if (userEmail) {
        document.getElementById("profile-email").innerText = userEmail;
    }

    // Extract name from email (part before @)
    const userName = userEmail ? userEmail.split("@")[0].toUpperCase() : "User";
    document.getElementById("profile-name").innerText = userName;

    // Calculate total waste contribution from all pickups
    const pickups = JSON.parse(localStorage.getItem("pickups")) || [];
    let totalWaste = 0;

    pickups.forEach(pickup => {
        totalWaste += pickup.total_kg || 0;
    });

    document.getElementById("profile-waste").innerText = totalWaste.toFixed(1) + " kg";

    // Handle pickup button click to send data to backend
    const scheduleBtn = document.getElementById('scheduleBtn');
    if (scheduleBtn) {
        scheduleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            bookPickup();
        });
    }
};

// Close modal when clicking outside the modal content
window.onclick = function(event) {
    const modal = document.getElementById('successModal');
    if (modal && event.target == modal) {
        modal.style.display = 'none';
    }
};