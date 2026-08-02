document.addEventListener("DOMContentLoaded", function() {
    loadPromotions();
});

function loadPromotions() {
    showPromotionLoading();

    fetch('/api/promotions')
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch promotions');
            return response.json();
        })
        .then(data => {
            displayPromotions(data);
        })
        .catch(error => {
            console.error('Error fetching promotions:', error);
            showPromotionError('Failed to load promotions. Please try again.');
        })
        .finally(() => hidePromotionLoading());
}

function displayPromotions(promotions) {
    var grid = document.getElementById("promotionsGrid");
    var noResultsMsg = document.getElementById("promotionNoResultsMessage");

    if (promotions.length === 0) {
        grid.innerHTML = "";
        noResultsMsg.classList.remove("hidden");
        return;
    }

    noResultsMsg.classList.add("hidden");

    var html = "";
    for (var i = 0; i < promotions.length; i++) {
        var promotion = promotions[i];
        if (promotion.isActive) {
            html += createPromotionCard(promotion);
        }
    }

    grid.innerHTML = html;

    var copyButtons = document.querySelectorAll(".copy-coupon-btn");
    for (var j = 0; j < copyButtons.length; j++) {
        copyButtons[j].addEventListener("click", handleCopyCoupon);
    }
}

function createPromotionCard(promotion) {
    return `
        <div class="bg-white/10 backdrop-blur-md rounded-lg p-6 hover:bg-white/20 transition duration-300">
            <div class="mb-4">
                <h3 class="text-xl font-bold text-white mb-2">${promotion.title}</h3>
                <p class="text-white/70 text-sm">${promotion.description}</p>
            </div>
            
            <div class="mb-4">
                <div class="bg-white/20 rounded-lg p-4 border-2 border-dashed border-white/30">
                    <div class="text-center">
                        <p class="text-white/80 text-sm mb-1">Coupon Code</p>
                        <p class="text-white font-bold text-lg tracking-wider" id="coupon-${promotion.id}">${promotion.couponCode}</p>
                    </div>
                </div>
            </div>
            
            <div class="mb-4">
                <div class="flex justify-between items-center">
                    <span class="text-white/80">Discount</span>
                    <span class="text-green-400 font-bold text-lg">$${promotion.discountAmount}</span>
                </div>
            </div>
            
            <button class="copy-coupon-btn w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-md transition duration-300" 
                    data-coupon-code="${promotion.couponCode}">
                Copy Coupon Code
            </button>
        </div>
    `;
}

function handleCopyCoupon(event) {
    var couponCode = event.target.getAttribute("data-coupon-code");

    navigator.clipboard.writeText(couponCode).then(function() {
        var button = event.target;
        var originalText = button.textContent;

        button.textContent = "Copied!";
        button.classList.remove("bg-green-600", "hover:bg-green-700");
        button.classList.add("bg-blue-600");

        setTimeout(function() {
            button.textContent = originalText;
            button.classList.remove("bg-blue-600");
            button.classList.add("bg-green-600", "hover:bg-green-700");
        }, 2000);
    }).catch(function(err) {
        console.error('Failed to copy coupon code: ', err);
    });
}

function showPromotionLoading() {
    document.getElementById("promotionLoadingSpinner").classList.remove("hidden");
    document.getElementById("promotionsGrid").classList.add("hidden");
    document.getElementById("promotionNoResultsMessage").classList.add("hidden");
}

function hidePromotionLoading() {
    document.getElementById("promotionLoadingSpinner").classList.add("hidden");
    document.getElementById("promotionsGrid").classList.remove("hidden");
}

function showPromotionError(message) {
    var grid = document.getElementById("promotionsGrid");
    grid.innerHTML = `
        <div class="col-span-full text-center py-12">
            <div class="text-red-400 text-xl">${message}</div>
        </div>
    `;
}