using SURE_Store_API.DTOs;
using SURE_Store_API.Models;

namespace SURE_Store_API.Services
{
    /// <summary>
    /// Interface for order service operations
    /// Defines the contract for order-related business logic
    /// </summary>
    public interface IOrderService
    {
        /// <summary>
        /// Creates a new order from cart items
        /// </summary>
        /// <param name="userId">The ID of the user creating the order</param>
        /// <param name="request">Order creation request with items and shipping details</param>
        /// <returns>Created order DTO</returns>
        Task<OrderDto> CreateOrderAsync(string userId, CreateOrderRequest request);

        /// <summary>
        /// Retrieves an order by its ID
        /// </summary>
        /// <param name="orderId">The ID of the order to retrieve</param>
        /// <param name="userId">The ID of the user requesting the order (for authorization)</param>
        /// <returns>Order DTO if found, null otherwise</returns>
        Task<OrderDto?> GetOrderByIdAsync(int orderId, string userId);

        /// <summary>
        /// Retrieves all orders for a specific user
        /// </summary>
        /// <param name="userId">The ID of the user</param>
        /// <param name="page">Page number for pagination</param>
        /// <param name="pageSize">Number of items per page</param>
        /// <returns>Paginated list of user orders</returns>
        Task<OrderListResponse> GetUserOrdersAsync(string userId, int page = 1, int pageSize = 10);

        /// <summary>
        /// Retrieves all orders (admin only)
        /// </summary>
        /// <param name="page">Page number for pagination</param>
        /// <param name="pageSize">Number of items per page</param>
        /// <param name="status">Optional status filter</param>
        /// <returns>Paginated list of all orders</returns>
        Task<OrderListResponse> GetAllOrdersAsync(int page = 1, int pageSize = 10, OrderStatus? status = null);

        /// <summary>
        /// Updates the status of an order
        /// </summary>
        /// <param name="orderId">The ID of the order to update</param>
        /// <param name="request">Order update request</param>
        /// <returns>Updated order DTO</returns>
        Task<OrderDto> UpdateOrderStatusAsync(int orderId, UpdateOrderRequest request);

        /// <summary>
        /// Cancels an order
        /// </summary>
        /// <param name="orderId">The ID of the order to cancel</param>
        /// <param name="userId">The ID of the user cancelling the order</param>
        /// <returns>True if cancellation was successful</returns>
        Task<bool> CancelOrderAsync(int orderId, string userId);

        /// <summary>
        /// Processes payment for an order
        /// </summary>
        /// <param name="orderId">The ID of the order to process payment for</param>
        /// <param name="paymentMethod">Payment method information</param>
        /// <returns>Payment processing result</returns>
        Task<bool> ProcessPaymentAsync(int orderId, string paymentMethod);

        /// <summary>
        /// Gets order statistics for admin dashboard
        /// </summary>
        /// <returns>Order statistics</returns>
        Task<OrderStatisticsDto> GetOrderStatisticsAsync();
    }

    /// <summary>
    /// Data transfer object for order statistics
    /// </summary>
    public class OrderStatisticsDto
    {
        public int TotalOrders { get; set; }
        public int PendingOrders { get; set; }
        public int ProcessingOrders { get; set; }
        public int ShippedOrders { get; set; }
        public int DeliveredOrders { get; set; }
        public int CancelledOrders { get; set; }
        public decimal TotalRevenue { get; set; }
        public decimal AverageOrderValue { get; set; }
    }
} 