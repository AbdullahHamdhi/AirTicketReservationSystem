<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<div class="mb-16 mt-16">
    <h2 class="text-3xl font-bold text-white mb-4">Current Promotions</h2>
</div>

<!-- Loading Spinner -->
<div id="promotionLoadingSpinner" class="hidden flex justify-center items-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
</div>

<!-- Promotions Grid -->
<div id="promotionsGrid" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    <!-- Promotion cards will be populated here -->
</div>

<!-- No Results Message -->
<div id="promotionNoResultsMessage" class="hidden text-center py-12">
    <div class="text-white text-xl">No active promotions found.</div>
</div>

<script src="/resources/js/promotions.js"></script>