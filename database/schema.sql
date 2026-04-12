-- ============================================================
--  TEDD Beauty E-Commerce — Complete MySQL DDL
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;
SET sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_DATE,NO_ZERO_IN_DATE,ERROR_FOR_DIVISION_BY_ZERO';

-- ============================================================
--  TABLES
-- ============================================================

-- ------------------------------------------------------------
-- 1. USER
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `user` (
    `user_id`       INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `first_name`    VARCHAR(80)     NOT NULL,
    `last_name`     VARCHAR(80)     NOT NULL,
    `email`         VARCHAR(255)    NOT NULL,
    `password_hash` VARCHAR(255)    NOT NULL,
    `phone`         VARCHAR(20)     DEFAULT NULL,
    `role`          ENUM('customer','admin') NOT NULL DEFAULT 'customer',
    `is_active`     TINYINT(1)      NOT NULL DEFAULT 1,
    `created_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`user_id`),
    UNIQUE KEY `uq_user_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 2. ADDRESS  (users can store multiple shipping addresses)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `address` (
    `address_id`    INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `user_id`       INT UNSIGNED    NOT NULL,
    `label`         VARCHAR(50)     DEFAULT 'Home',   -- e.g. Home, Work
    `full_name`     VARCHAR(160)    NOT NULL,
    `line1`         VARCHAR(255)    NOT NULL,
    `line2`         VARCHAR(255)    DEFAULT NULL,
    `city`          VARCHAR(100)    NOT NULL,
    `state`         VARCHAR(100)    DEFAULT NULL,
    `postal_code`   VARCHAR(20)     NOT NULL,
    `country`       VARCHAR(80)     NOT NULL DEFAULT 'Egypt',
    `is_default`    TINYINT(1)      NOT NULL DEFAULT 0,
    `created_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`address_id`),
    KEY `idx_address_user` (`user_id`),
    CONSTRAINT `fk_address_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 3. CATEGORY  (e.g. Lip Gloss, Lip Balm, Lip Oil, Sets…)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `category` (
    `category_id`   INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `name`          VARCHAR(100)    NOT NULL,
    `slug`          VARCHAR(120)    NOT NULL,
    `description`   TEXT            DEFAULT NULL,
    `parent_id`     INT UNSIGNED    DEFAULT NULL,   -- supports sub-categories
    `is_active`     TINYINT(1)      NOT NULL DEFAULT 1,
    PRIMARY KEY (`category_id`),
    UNIQUE KEY `uq_category_slug` (`slug`),
    KEY `idx_category_parent` (`parent_id`),
    CONSTRAINT `fk_category_parent` FOREIGN KEY (`parent_id`) REFERENCES `category` (`category_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 4. PRODUCT
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `product` (
    `product_id`        INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `category_id`       INT UNSIGNED    NOT NULL,
    `name`              VARCHAR(200)    NOT NULL,
    `slug`              VARCHAR(220)    NOT NULL,
    `description`       TEXT            DEFAULT NULL,
    `ingredients`       TEXT            DEFAULT NULL,
    `how_to_use`        TEXT            DEFAULT NULL,
    `base_price`        DECIMAL(10,2)   NOT NULL,
    `is_active`         TINYINT(1)      NOT NULL DEFAULT 1,
    `is_featured`       TINYINT(1)      NOT NULL DEFAULT 0,
    `created_at`        DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`        DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`product_id`),
    UNIQUE KEY `uq_product_slug` (`slug`),
    KEY `idx_product_category` (`category_id`),
    CONSTRAINT `fk_product_category` FOREIGN KEY (`category_id`) REFERENCES `category` (`category_id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 5. SHADE  (color variants per product)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `shade` (
    `shade_id`      INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `product_id`    INT UNSIGNED    NOT NULL,
    `name`          VARCHAR(100)    NOT NULL,   -- e.g. "Berry Bliss", "Clear"
    `hex_color`     CHAR(7)         DEFAULT NULL,  -- e.g. #FF8FAB
    `sku`           VARCHAR(80)     NOT NULL,
    `price_modifier`DECIMAL(10,2)  NOT NULL DEFAULT 0.00,  -- added to base_price
    `stock_qty`     INT UNSIGNED    NOT NULL DEFAULT 0,
    `is_active`     TINYINT(1)      NOT NULL DEFAULT 1,
    `created_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`shade_id`),
    UNIQUE KEY `uq_shade_sku` (`sku`),
    KEY `idx_shade_product` (`product_id`),
    CONSTRAINT `fk_shade_product` FOREIGN KEY (`product_id`) REFERENCES `product` (`product_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 6. PRODUCT_IMAGE
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `product_image` (
    `image_id`      INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `product_id`    INT UNSIGNED    NOT NULL,
    `shade_id`      INT UNSIGNED    DEFAULT NULL,  -- NULL = applies to all shades
    `url`           VARCHAR(500)    NOT NULL,
    `alt_text`      VARCHAR(255)    DEFAULT NULL,
    `sort_order`    TINYINT UNSIGNED NOT NULL DEFAULT 0,
    `is_primary`    TINYINT(1)      NOT NULL DEFAULT 0,
    PRIMARY KEY (`image_id`),
    KEY `idx_img_product` (`product_id`),
    KEY `idx_img_shade`   (`shade_id`),
    CONSTRAINT `fk_img_product` FOREIGN KEY (`product_id`) REFERENCES `product` (`product_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_img_shade`   FOREIGN KEY (`shade_id`)   REFERENCES `shade`   (`shade_id`)   ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 7. COUPON
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `coupon` (
    `coupon_id`         INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `code`              VARCHAR(50)     NOT NULL,
    `discount_type`     ENUM('percentage','fixed') NOT NULL DEFAULT 'percentage',
    `discount_value`    DECIMAL(10,2)   NOT NULL,
    `min_order_amount`  DECIMAL(10,2)   DEFAULT NULL,
    `max_uses`          INT UNSIGNED    DEFAULT NULL,
    `used_count`        INT UNSIGNED    NOT NULL DEFAULT 0,
    `valid_from`        DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `valid_until`       DATETIME        DEFAULT NULL,
    `is_active`         TINYINT(1)      NOT NULL DEFAULT 1,
    PRIMARY KEY (`coupon_id`),
    UNIQUE KEY `uq_coupon_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 8. ORDER
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `order` (
    `order_id`          INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `user_id`           INT UNSIGNED    NOT NULL,
    `address_id`        INT UNSIGNED    NOT NULL,
    `coupon_id`         INT UNSIGNED    DEFAULT NULL,
    `status`            ENUM('pending','confirmed','processing','shipped','delivered','cancelled','refunded')
                                        NOT NULL DEFAULT 'pending',
    `subtotal`          DECIMAL(10,2)   NOT NULL,
    `discount_amount`   DECIMAL(10,2)   NOT NULL DEFAULT 0.00,
    `shipping_cost`     DECIMAL(10,2)   NOT NULL DEFAULT 0.00,
    `total_amount`      DECIMAL(10,2)   NOT NULL,
    `notes`             TEXT            DEFAULT NULL,
    `placed_at`         DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`        DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`order_id`),
    KEY `idx_order_user`   (`user_id`),
    KEY `idx_order_coupon` (`coupon_id`),
    CONSTRAINT `fk_order_user`    FOREIGN KEY (`user_id`)    REFERENCES `user`    (`user_id`)    ON DELETE RESTRICT,
    CONSTRAINT `fk_order_address` FOREIGN KEY (`address_id`) REFERENCES `address` (`address_id`) ON DELETE RESTRICT,
    CONSTRAINT `fk_order_coupon`  FOREIGN KEY (`coupon_id`)  REFERENCES `coupon`  (`coupon_id`)  ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 9. ORDER_ITEM
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `order_item` (
    `order_item_id` INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `order_id`      INT UNSIGNED    NOT NULL,
    `shade_id`      INT UNSIGNED    NOT NULL,
    `quantity`      SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    `unit_price`    DECIMAL(10,2)   NOT NULL,  -- price snapshot at time of order
    `shade_name`    VARCHAR(100)    NOT NULL,  -- snapshot
    `product_name`  VARCHAR(200)    NOT NULL,  -- snapshot
    PRIMARY KEY (`order_item_id`),
    KEY `idx_oi_order` (`order_id`),
    KEY `idx_oi_shade` (`shade_id`),
    CONSTRAINT `fk_oi_order` FOREIGN KEY (`order_id`) REFERENCES `order` (`order_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_oi_shade` FOREIGN KEY (`shade_id`) REFERENCES `shade` (`shade_id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 10. PAYMENT
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `payment` (
    `payment_id`        INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `order_id`          INT UNSIGNED    NOT NULL,
    `method`            ENUM('credit_card','debit_card','paypal','cash_on_delivery','bank_transfer')
                                        NOT NULL,
    `status`            ENUM('pending','completed','failed','refunded') NOT NULL DEFAULT 'pending',
    `amount`            DECIMAL(10,2)   NOT NULL,
    `transaction_ref`   VARCHAR(255)    DEFAULT NULL,
    `paid_at`           DATETIME        DEFAULT NULL,
    `created_at`        DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`payment_id`),
    KEY `idx_payment_order` (`order_id`),
    CONSTRAINT `fk_payment_order` FOREIGN KEY (`order_id`) REFERENCES `order` (`order_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 11. REVIEW
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `review` (
    `review_id`     INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `product_id`    INT UNSIGNED    NOT NULL,
    `user_id`       INT UNSIGNED    NOT NULL,
    `shade_id`      INT UNSIGNED    DEFAULT NULL,
    `rating`        TINYINT UNSIGNED NOT NULL,        -- 1-5
    `title`         VARCHAR(150)    DEFAULT NULL,
    `body`          TEXT            DEFAULT NULL,
    `is_verified`   TINYINT(1)      NOT NULL DEFAULT 0,
    `is_approved`   TINYINT(1)      NOT NULL DEFAULT 0,
    `created_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`review_id`),
    UNIQUE KEY `uq_review_user_product` (`user_id`, `product_id`),
    KEY `idx_review_product` (`product_id`),
    CONSTRAINT `fk_review_product` FOREIGN KEY (`product_id`) REFERENCES `product`  (`product_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_review_user`    FOREIGN KEY (`user_id`)    REFERENCES `user`      (`user_id`)    ON DELETE CASCADE,
    CONSTRAINT `fk_review_shade`   FOREIGN KEY (`shade_id`)   REFERENCES `shade`     (`shade_id`)   ON DELETE SET NULL,
    CONSTRAINT `chk_rating` CHECK (`rating` BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
-- 12. WISHLIST
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `wishlist` (
    `wishlist_id`   INT UNSIGNED    NOT NULL AUTO_INCREMENT,
    `user_id`       INT UNSIGNED    NOT NULL,
    `shade_id`      INT UNSIGNED    NOT NULL,
    `added_at`      DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`wishlist_id`),
    UNIQUE KEY `uq_wishlist_user_shade` (`user_id`, `shade_id`),
    CONSTRAINT `fk_wishlist_user`  FOREIGN KEY (`user_id`)  REFERENCES `user`  (`user_id`)  ON DELETE CASCADE,
    CONSTRAINT `fk_wishlist_shade` FOREIGN KEY (`shade_id`) REFERENCES `shade` (`shade_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 13. FQA (Frequently Asked Questions)
-- ============================================================

CREATE TABLE FQA(
    question_id INT NOT NULL AUTO_INCREMENT ,
    question VARCHAR(255) NOT NULL,
    answer VARCHAR(255) NOT NULL,
    PRIMARY KEY (`question_id`)
    );

-- ============================================================
--  TRIGGERS
-- ============================================================

DELIMITER $$

-- ------------------------------------------------------------
-- T1. Decrease stock when an order item is inserted
-- ------------------------------------------------------------
CREATE TRIGGER `trg_decrease_stock_on_order`
AFTER INSERT ON `order_item`
FOR EACH ROW
BEGIN
    UPDATE `shade`
    SET    `stock_qty` = `stock_qty` - NEW.`quantity`
    WHERE  `shade_id`  = NEW.`shade_id`;
END$$


-- ------------------------------------------------------------
-- T2. Restore stock when an order is cancelled or refunded
-- ------------------------------------------------------------
CREATE TRIGGER `trg_restore_stock_on_cancel`
AFTER UPDATE ON `order`
FOR EACH ROW
BEGIN
    IF NEW.`status` IN ('cancelled', 'refunded')
       AND OLD.`status` NOT IN ('cancelled', 'refunded') THEN
        UPDATE `shade` s
        INNER JOIN `order_item` oi ON oi.`shade_id` = s.`shade_id`
        SET s.`stock_qty` = s.`stock_qty` + oi.`quantity`
        WHERE oi.`order_id` = NEW.`order_id`;
    END IF;
END$$


-- ------------------------------------------------------------
-- T3. Prevent inserting an order item when stock is insufficient
-- ------------------------------------------------------------
CREATE TRIGGER `trg_check_stock_before_order`
BEFORE INSERT ON `order_item`
FOR EACH ROW
BEGIN
    DECLARE available INT;
    SELECT `stock_qty` INTO available
    FROM   `shade`
    WHERE  `shade_id` = NEW.`shade_id`;

    IF available < NEW.`quantity` THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Insufficient stock for the selected shade.';
    END IF;
END$$


-- ------------------------------------------------------------
-- T4. Increment coupon used_count when an order with a coupon is placed
-- ------------------------------------------------------------
CREATE TRIGGER `trg_increment_coupon_usage`
AFTER INSERT ON `order`
FOR EACH ROW
BEGIN
    IF NEW.`coupon_id` IS NOT NULL THEN
        UPDATE `coupon`
        SET    `used_count` = `used_count` + 1
        WHERE  `coupon_id`  = NEW.`coupon_id`;
    END IF;
END$$


-- ------------------------------------------------------------
-- T5. Auto-confirm order once payment is completed
-- ------------------------------------------------------------
CREATE TRIGGER `trg_confirm_order_on_payment`
AFTER UPDATE ON `payment`
FOR EACH ROW
BEGIN
    IF NEW.`status` = 'completed' AND OLD.`status` != 'completed' THEN
        UPDATE `order`
        SET    `status` = 'confirmed'
        WHERE  `order_id` = NEW.`order_id`
          AND  `status`   = 'pending';
    END IF;
END$$


-- ------------------------------------------------------------
-- T6. Enforce only one default address per user
-- ------------------------------------------------------------
CREATE TRIGGER `trg_single_default_address`
BEFORE INSERT ON `address`
FOR EACH ROW
BEGIN
    IF NEW.`is_default` = 1 THEN
        UPDATE `address`
        SET    `is_default` = 0
        WHERE  `user_id` = NEW.`user_id`;
    END IF;
END$$


DELIMITER ;

SET FOREIGN_KEY_CHECKS = 1;


-- ============================================================
--  END OF DDL
-- ============================================================