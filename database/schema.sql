-- ============================================================
-- PRECISION LEDGER — Laundry Atelier
-- Database Schema (PostgreSQL)
-- Generated from frontend data mapping
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. BUSINESS SETTINGS
-- Source: SettingsView → Business Profile, Operational Logic,
--         Visual Identity, Communications
-- ============================================================

CREATE TABLE business_settings (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_name       VARCHAR(255) NOT NULL DEFAULT 'Precision Ledger Laundry',
    phone_number    VARCHAR(30),
    address         TEXT,
    logo_url        TEXT,

    -- Operational Logic
    currency_code   VARCHAR(10) NOT NULL DEFAULT 'IDR',
    currency_symbol VARCHAR(10) NOT NULL DEFAULT 'Rp',
    tax_percentage  DECIMAL(5,2) NOT NULL DEFAULT 10.00,
    default_turnaround_hours INT NOT NULL DEFAULT 48,

    -- Visual Identity
    brand_primary_color VARCHAR(7) DEFAULT '#1b558b',
    font_headline   VARCHAR(100) DEFAULT 'Manrope',
    font_body       VARCHAR(100) DEFAULT 'Inter',

    -- Communications & Output
    sms_alerts_enabled        BOOLEAN NOT NULL DEFAULT TRUE,
    whatsapp_notifications    BOOLEAN NOT NULL DEFAULT TRUE,
    auto_print_receipts       BOOLEAN NOT NULL DEFAULT FALSE,
    daily_report_email        BOOLEAN NOT NULL DEFAULT TRUE,

    -- Storage
    storage_used_gb    DECIMAL(10,2) DEFAULT 0,
    storage_limit_gb   DECIMAL(10,2) DEFAULT 100,

    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ============================================================
-- 2. STAFF / USERS
-- Source: SettingsView → User Management, Layout → Sidebar user
-- ============================================================

CREATE TYPE user_role AS ENUM ('admin', 'manager', 'cashier', 'staff');

CREATE TABLE staff (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name       VARCHAR(255) NOT NULL,
    email           VARCHAR(255) UNIQUE NOT NULL,
    phone           VARCHAR(30),
    password_hash   TEXT NOT NULL,
    role            user_role NOT NULL DEFAULT 'staff',
    initials        VARCHAR(4),
    avatar_url      TEXT,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    last_login_at   TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_staff_email ON staff(email);
CREATE INDEX idx_staff_role ON staff(role);


-- ============================================================
-- 3. CUSTOMERS
-- Source: CustomersView → Customer Database, detail panel,
--         DashboardView → Ledger entries
-- ============================================================

CREATE TYPE customer_tier AS ENUM ('walk_in', 'regular', 'vip');

CREATE TABLE customers (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name       VARCHAR(255) NOT NULL,
    email           VARCHAR(255),
    phone           VARCHAR(30),
    initials        VARCHAR(4),
    avatar_url      TEXT,
    tier            customer_tier NOT NULL DEFAULT 'walk_in',

    -- Computed / cached analytics (updated via trigger or cron)
    total_orders    INT NOT NULL DEFAULT 0,
    lifetime_value  DECIMAL(12,2) NOT NULL DEFAULT 0,
    last_order_at   TIMESTAMPTZ,

    -- Preferences & notes (from CustomersView detail panel)
    permanent_notes TEXT,           -- e.g. "Allergic to scented soap..."
    preferred_detergent VARCHAR(255),
    starch_preference   VARCHAR(100),

    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_customers_tier ON customers(tier);
CREATE INDEX idx_customers_phone ON customers(phone);
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_name ON customers(full_name);


-- ============================================================
-- 4. SERVICE CATALOG
-- Source: ServicesView → Service cards
--         OrderEntryView → Service selection
-- ============================================================

CREATE TYPE service_category AS ENUM ('wash', 'dry_cleaning', 'ironing', 'specialized');
CREATE TYPE service_status AS ENUM ('active', 'inactive');

CREATE TABLE services (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code            VARCHAR(20) UNIQUE NOT NULL,  -- e.g. SVC-001
    name            VARCHAR(255) NOT NULL,         -- e.g. "Standard Wash & Fold"
    category        service_category NOT NULL,
    description     TEXT,
    price           DECIMAL(10,2) NOT NULL,
    unit            VARCHAR(20) NOT NULL,          -- kg, pc, set
    turnaround_hours INT NOT NULL DEFAULT 24,      -- e.g. 24, 48, 120 (5 days)
    status          service_status NOT NULL DEFAULT 'active',
    icon_name       VARCHAR(50),                   -- lucide icon reference
    sort_order      INT NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_services_category ON services(category);
CREATE INDEX idx_services_status ON services(status);


-- ============================================================
-- 5. ORDERS
-- Source: OrderEntryView → Order creation flow
--         DashboardView → Ledger entries, metrics
-- ============================================================

CREATE TYPE order_status AS ENUM (
    'pending',
    'processing',
    'ready',
    'completed',
    'cancelled',
    'picked_up'
);

CREATE TYPE payment_method AS ENUM ('cash', 'transfer', 'qris');
CREATE TYPE payment_status AS ENUM ('unpaid', 'paid', 'refunded', 'partial');

CREATE TABLE orders (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number      VARCHAR(20) UNIQUE NOT NULL,  -- e.g. #PL-88291
    customer_id       UUID REFERENCES customers(id) ON DELETE SET NULL,
    staff_id          UUID REFERENCES staff(id) ON DELETE SET NULL,

    -- Status
    status            order_status NOT NULL DEFAULT 'pending',

    -- Financial
    subtotal          DECIMAL(12,2) NOT NULL DEFAULT 0,
    tax_amount        DECIMAL(12,2) NOT NULL DEFAULT 0,
    tax_percentage    DECIMAL(5,2) NOT NULL DEFAULT 10.00,
    express_surcharge DECIMAL(12,2) NOT NULL DEFAULT 0,
    discount_amount   DECIMAL(12,2) NOT NULL DEFAULT 0,
    total_amount      DECIMAL(12,2) NOT NULL DEFAULT 0,

    -- Payment
    payment_method    payment_method,
    payment_status    payment_status NOT NULL DEFAULT 'unpaid',
    paid_at           TIMESTAMPTZ,

    -- Delivery
    is_express        BOOLEAN NOT NULL DEFAULT FALSE,
    is_delivery       BOOLEAN NOT NULL DEFAULT FALSE,
    delivery_address  TEXT,
    estimated_ready_at TIMESTAMPTZ,
    ready_at          TIMESTAMPTZ,
    picked_up_at      TIMESTAMPTZ,

    -- Notes
    special_instructions TEXT,    -- from "Special Instructions" textarea

    -- Notifications
    notification_sent  BOOLEAN NOT NULL DEFAULT FALSE,

    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_staff ON orders(staff_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_number ON orders(order_number);


-- ============================================================
-- 6. ORDER ITEMS (line items)
-- Source: OrderEntryView → "Current Order" panel
-- ============================================================

CREATE TABLE order_items (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id        UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    service_id      UUID REFERENCES services(id) ON DELETE SET NULL,

    service_name    VARCHAR(255) NOT NULL,        -- snapshot at time of order
    description     VARCHAR(255),                 -- e.g. "Standard Load", "2-piece silk blend"
    quantity        DECIMAL(10,2) NOT NULL,        -- 5.0 kg, 1 unit, etc.
    unit            VARCHAR(20) NOT NULL,
    unit_price      DECIMAL(10,2) NOT NULL,        -- price at time of order
    line_total      DECIMAL(12,2) NOT NULL,        -- quantity * unit_price

    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_service ON order_items(service_id);


-- ============================================================
-- 7. INVENTORY / SUPPLIES
-- Source: InventoryView → Supply table, alerts, bulk capacity
--         DashboardView → Critical Stock Alert
-- ============================================================

CREATE TYPE inventory_category AS ENUM (
    'detergents', 
    'softeners', 
    'packaging', 
    'equipment'
);

CREATE TYPE stock_status AS ENUM (
    'in_stock', 
    'low_stock', 
    'out_of_stock', 
    'reorder_pending'
);

CREATE TABLE inventory_items (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name            VARCHAR(255) NOT NULL,
    category        inventory_category NOT NULL,
    quantity         DECIMAL(10,2) NOT NULL DEFAULT 0,
    unit            VARCHAR(20) NOT NULL,           -- Liters, Pieces, kg
    min_stock       DECIMAL(10,2) NOT NULL DEFAULT 0,
    status          stock_status NOT NULL DEFAULT 'in_stock',
    image_url       TEXT,
    cost_per_unit   DECIMAL(10,2),                  -- for valuation
    supplier        VARCHAR(255),
    last_restocked_at TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_inventory_category ON inventory_items(category);
CREATE INDEX idx_inventory_status ON inventory_items(status);


-- ============================================================
-- 8. INVENTORY USAGE LOG
-- Source: InventoryView → "Record Usage" button
-- ============================================================

CREATE TABLE inventory_usage_log (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_id         UUID NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
    order_id        UUID REFERENCES orders(id) ON DELETE SET NULL,
    staff_id        UUID REFERENCES staff(id) ON DELETE SET NULL,
    quantity_used   DECIMAL(10,2) NOT NULL,
    notes           TEXT,
    used_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_usage_log_item ON inventory_usage_log(item_id);
CREATE INDEX idx_usage_log_order ON inventory_usage_log(order_id);


-- ============================================================
-- 9. INVENTORY RESTOCK LOG
-- Source: InventoryView → "Add Stock" button
-- ============================================================

CREATE TABLE inventory_restock_log (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_id         UUID NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
    staff_id        UUID REFERENCES staff(id) ON DELETE SET NULL,
    quantity_added  DECIMAL(10,2) NOT NULL,
    cost_total      DECIMAL(12,2),
    supplier        VARCHAR(255),
    notes           TEXT,
    restocked_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_restock_log_item ON inventory_restock_log(item_id);


-- ============================================================
-- 10. EXPENSES (Operating Burn)
-- Source: ReportsView → Operating Burn section
-- ============================================================

CREATE TYPE expense_category AS ENUM (
    'utilities',
    'chemicals_supplies',
    'maintenance',
    'rent',
    'salaries',
    'equipment',
    'other'
);

CREATE TABLE expenses (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category        expense_category NOT NULL,
    description     TEXT,
    amount          DECIMAL(12,2) NOT NULL,
    staff_id        UUID REFERENCES staff(id) ON DELETE SET NULL,
    receipt_url     TEXT,
    expense_date    DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_expenses_category ON expenses(category);
CREATE INDEX idx_expenses_date ON expenses(expense_date DESC);


-- ============================================================
-- 11. NOTIFICATIONS LOG
-- Source: DashboardView → Urgent Requests,
--         Header → Bell icon notification badge
-- ============================================================

CREATE TYPE notification_type AS ENUM (
    'order_ready',
    'order_overdue',
    'stock_alert',
    'payment_received',
    'delivery_scheduled',
    'system'
);

CREATE TYPE notification_channel AS ENUM ('in_app', 'sms', 'whatsapp', 'email');

CREATE TABLE notifications (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type            notification_type NOT NULL,
    channel         notification_channel NOT NULL DEFAULT 'in_app',
    title           VARCHAR(255) NOT NULL,
    message         TEXT,
    order_id        UUID REFERENCES orders(id) ON DELETE SET NULL,
    customer_id     UUID REFERENCES customers(id) ON DELETE SET NULL,
    staff_id        UUID REFERENCES staff(id) ON DELETE SET NULL,  -- recipient
    is_read         BOOLEAN NOT NULL DEFAULT FALSE,
    sent_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_staff ON notifications(staff_id, is_read);
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_sent ON notifications(sent_at DESC);


-- ============================================================
-- 12. BRAND COLORS (Visual Identity)
-- Source: SettingsView → Brand Primary Color swatches
-- ============================================================

CREATE TABLE brand_colors (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    hex_code        VARCHAR(7) NOT NULL,       -- e.g. #1b558b
    is_primary      BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order      INT NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ============================================================
-- 13. DAILY REPORT SNAPSHOTS
-- Source: ReportsView → Financial Intelligence metrics,
--         Dashboard → metric cards
-- ============================================================

CREATE TABLE daily_reports (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_date     DATE UNIQUE NOT NULL,
    total_orders    INT NOT NULL DEFAULT 0,
    gross_revenue   DECIMAL(12,2) NOT NULL DEFAULT 0,
    total_expenses  DECIMAL(12,2) NOT NULL DEFAULT 0,
    net_profit      DECIMAL(12,2) NOT NULL DEFAULT 0,
    avg_order_value DECIMAL(10,2) NOT NULL DEFAULT 0,

    -- Service mix percentages
    wash_fold_pct   DECIMAL(5,2) DEFAULT 0,
    dry_cleaning_pct DECIMAL(5,2) DEFAULT 0,
    ironing_pct     DECIMAL(5,2) DEFAULT 0,
    specialized_pct DECIMAL(5,2) DEFAULT 0,

    orders_processing INT DEFAULT 0,
    orders_ready      INT DEFAULT 0,
    orders_completed  INT DEFAULT 0,

    generated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_daily_reports_date ON daily_reports(report_date DESC);


-- ============================================================
-- VIEWS — Useful aggregations
-- ============================================================

-- Customer lifetime stats (for CustomersView detail panel)
CREATE VIEW v_customer_stats AS
SELECT 
    c.id,
    c.full_name,
    c.tier,
    c.total_orders,
    c.lifetime_value,
    c.last_order_at,
    c.permanent_notes,
    -- Average return interval
    CASE 
        WHEN c.total_orders > 1 THEN
            EXTRACT(DAY FROM (NOW() - c.created_at)) / NULLIF(c.total_orders - 1, 0)
        ELSE NULL
    END AS avg_days_between_orders
FROM customers c
WHERE c.is_active = TRUE;


-- Today's dashboard metrics
CREATE VIEW v_dashboard_today AS
SELECT
    COUNT(*) FILTER (WHERE DATE(o.created_at) = CURRENT_DATE) AS todays_orders,
    COALESCE(SUM(o.total_amount) FILTER (WHERE DATE(o.created_at) = CURRENT_DATE), 0) AS todays_revenue,
    COUNT(*) FILTER (WHERE o.status = 'processing') AS in_processing,
    COUNT(*) FILTER (WHERE o.status = 'processing' AND o.is_express = TRUE) AS express_processing,
    COUNT(*) FILTER (WHERE o.status = 'ready') AS ready_for_pickup
FROM orders o
WHERE o.status NOT IN ('cancelled');


-- Low stock inventory alerts (for Dashboard critical alert)
CREATE VIEW v_stock_alerts AS
SELECT 
    i.id,
    i.name,
    i.category,
    i.quantity,
    i.unit,
    i.min_stock,
    i.status
FROM inventory_items i
WHERE i.status IN ('low_stock', 'out_of_stock', 'reorder_pending')
ORDER BY 
    CASE i.status 
        WHEN 'out_of_stock' THEN 1
        WHEN 'low_stock' THEN 2
        WHEN 'reorder_pending' THEN 3
    END;


-- Inventory total valuation (for ReportsView)
CREATE VIEW v_inventory_valuation AS
SELECT
    SUM(i.quantity * COALESCE(i.cost_per_unit, 0)) AS total_valuation,
    COUNT(*) AS total_items,
    COUNT(*) FILTER (WHERE i.status = 'in_stock') AS healthy_items,
    COUNT(*) FILTER (WHERE i.status != 'in_stock') AS alert_items
FROM inventory_items i;


-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-update inventory status based on quantity vs min_stock
CREATE OR REPLACE FUNCTION fn_update_inventory_status()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.quantity <= 0 THEN
        NEW.status = 'out_of_stock';
    ELSIF NEW.quantity < NEW.min_stock THEN
        NEW.status = 'low_stock';
    ELSE
        NEW.status = 'in_stock';
    END IF;
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_inventory_status
    BEFORE UPDATE OF quantity ON inventory_items
    FOR EACH ROW
    EXECUTE FUNCTION fn_update_inventory_status();


-- Auto-update customer stats after order status change
CREATE OR REPLACE FUNCTION fn_update_customer_stats()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.customer_id IS NOT NULL AND NEW.status = 'completed' 
       AND (OLD.status IS DISTINCT FROM 'completed') THEN
        UPDATE customers SET
            total_orders = total_orders + 1,
            lifetime_value = lifetime_value + NEW.total_amount,
            last_order_at = NOW(),
            updated_at = NOW()
        WHERE id = NEW.customer_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_customer_stats
    AFTER UPDATE OF status ON orders
    FOR EACH ROW
    EXECUTE FUNCTION fn_update_customer_stats();


-- Auto-update the updated_at timestamp
CREATE OR REPLACE FUNCTION fn_update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_orders_timestamp
    BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

CREATE TRIGGER trg_customers_timestamp
    BEFORE UPDATE ON customers
    FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

CREATE TRIGGER trg_services_timestamp
    BEFORE UPDATE ON services
    FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

CREATE TRIGGER trg_settings_timestamp
    BEFORE UPDATE ON business_settings
    FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();


-- Generate order number sequence
CREATE SEQUENCE order_number_seq START WITH 88292;

CREATE OR REPLACE FUNCTION fn_generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL THEN
        NEW.order_number = '#PL-' || LPAD(nextval('order_number_seq')::TEXT, 5, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_order_number
    BEFORE INSERT ON orders
    FOR EACH ROW
    EXECUTE FUNCTION fn_generate_order_number();


-- ============================================================
-- SEED DATA — Matches the frontend mock data
-- ============================================================

-- Default business settings
INSERT INTO business_settings (shop_name, phone_number, address, currency_code, currency_symbol, tax_percentage, default_turnaround_hours)
VALUES ('Precision Ledger Laundry', '+62 812 3456 7890', 'Jl. Senopati No. 88, Kebayoran Baru, Jakarta Selatan, 12110', 'IDR', 'Rp', 10.00, 48);

-- Brand colors
INSERT INTO brand_colors (hex_code, is_primary, sort_order) VALUES
    ('#1b558b', TRUE, 1),
    ('#006a65', FALSE, 2),
    ('#6b4f00', FALSE, 3),
    ('#0f172a', FALSE, 4);

-- Staff
INSERT INTO staff (full_name, email, role, initials, password_hash) VALUES
    ('Alex Mercer', 'alex.mercer@precisionledger.com', 'manager', 'AM', '$2b$12$placeholder'),
    ('Marcus Chen', 'm.chen@precisionledger.com', 'staff', 'MC', '$2b$12$placeholder');

-- Services
INSERT INTO services (code, name, category, price, unit, turnaround_hours, description) VALUES
    ('SVC-001', 'Standard Wash & Fold', 'wash', 3.50, 'kg', 24, 'Everyday laundry, professionally cleaned and neatly folded.'),
    ('SVC-002', 'Executive Shirt Service', 'ironing', 4.00, 'pc', 24, 'Laundered and pressed with starch options.'),
    ('SVC-003', 'Silk & Delicate Dry Clean', 'dry_cleaning', 15.00, 'pc', 48, 'Gentle cleaning for sensitive fabrics like silk and lace.'),
    ('SVC-004', 'Leather Jacket Treatment', 'specialized', 45.00, 'pc', 120, 'Deep cleaning and conditioning for genuine leather.'),
    ('SVC-005', 'Bedding & Linen Wash', 'wash', 12.00, 'set', 24, 'Sanitized wash for duvet covers, sheets, and pillowcases.'),
    ('SVC-006', 'Suits (2-Piece)', 'dry_cleaning', 22.00, 'set', 48, 'Professional dry cleaning for business suits.');

-- Customers
INSERT INTO customers (full_name, email, phone, tier, initials, total_orders, lifetime_value, permanent_notes) VALUES
    ('Eleanor Abbott', 'eleanor.a@outlook.com', '+1 415-555-0182', 'regular', 'EA', 42, 2410.50, 'Allergic to scented soap. Use hypoallergenic detergent only. Prefers extra starch on button-down collars.'),
    ('Marcus Wright', NULL, '+1 555-0129', 'walk_in', 'MW', 3, 85.00, NULL),
    ('Julian Rossi', 'j.rossi@finance.co', NULL, 'vip', 'JR', 128, 9860.00, NULL),
    ('Sarah Chen', 'sarah.chen@tech.io', NULL, 'regular', 'SC', 12, 540.00, NULL);

-- Inventory
INSERT INTO inventory_items (name, category, quantity, unit, min_stock, cost_per_unit, image_url) VALUES
    ('Eco-Fresh Detergent', 'detergents', 1.2, 'Liters', 5.0, 12.50, 'https://images.unsplash.com/photo-1610557892470-55d9e80e0bce?auto=format&fit=crop&q=80&w=150'),
    ('Velvet Silk Softener', 'softeners', 18.5, 'Liters', 4.0, 18.00, 'https://images.unsplash.com/photo-1549465220-1d8c97924507?auto=format&fit=crop&q=80&w=150'),
    ('Luxury Hanger Tags', 'packaging', 0, 'Pieces', 500, 0.15, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=150'),
    ('Enzyme Spot Remover', 'detergents', 2.5, 'kg', 2.0, 35.00, 'https://images.unsplash.com/photo-1584622781564-1d9876a13d1e?auto=format&fit=crop&q=80&w=150');
