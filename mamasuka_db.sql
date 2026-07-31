-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 16, 2026 at 09:32 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mamasuka_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `extras`
--

CREATE TABLE `extras` (
  `id` char(36) NOT NULL,
  `food_id` char(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `extras`
--

INSERT INTO `extras` (`id`, `food_id`, `title`, `type`) VALUES
('21b74571-bdc8-4190-bf05-a022e8ca3a91', '68bf89ff-b575-4513-aafe-5127f57669c4', 'Add-ons', 'Multiple Choices'),
('60becb96-1452-477c-a671-0d2502292b16', 'f393cd2f-63fb-43a2-ad01-7f30be01f440', 'Add-ons', 'Multiple Choices'),
('753ce199-a2ee-404b-b69a-a911eb983e2d', 'f393cd2f-63fb-43a2-ad01-7f30be01f440', 'Sugar Level', 'Single Choice'),
('8b295005-b35f-40bd-a9f3-18b179651b61', 'e3f11a6f-eaa3-4bb4-8cff-32d31e8c277b', 'Sauce', 'Multiple Choices'),
('a4ea3d2c-ac29-4349-8a95-f80f9b5e4d0b', '5951aa7b-aaae-43ed-851e-01039204b4d7', 'Extras', 'Multiple Choices'),
('a58b6643-549d-4fed-9aaf-48edc14ed392', '170f0325-4590-4f7c-9cfa-f589c91c56d1', 'Extra Toppings', 'Multiple Choices'),
('cb85f1ca-7731-4b71-a7a6-27f894c1eb0c', 'fe51e4ae-4485-45fa-a74f-fd3354dd110c', 'Seasoning', 'Single Choice'),
('d2e7f03b-3a61-4490-80c1-bfbe49f719c8', '5951aa7b-aaae-43ed-851e-01039204b4d7', 'Temperature', 'Single Choice'),
('ddc62100-2eeb-495a-97f0-75d177daee01', '68bf89ff-b575-4513-aafe-5127f57669c4', 'Spice Level', 'Single Choice'),
('ddd39325-d6d1-456d-aa47-65b2e47e3bf1', 'fe51e4ae-4485-45fa-a74f-fd3354dd110c', 'Dipping Sauce', 'Multiple Choices'),
('ea40ae4a-c669-4ed9-a515-826505b4c260', '170f0325-4590-4f7c-9cfa-f589c91c56d1', 'Ice Cream', 'Single Choice'),
('f5e3d099-106d-4429-9f00-424dec7f6775', 'e0bb12ce-5be3-47cd-8193-c94da1173e24', 'Saos', 'Multiple Choices'),
('ffcef3a1-998b-47d1-a7de-2b5e901c0ba2', 'e3f11a6f-eaa3-4bb4-8cff-32d31e8c277b', 'Portion', 'Single Choice');

-- --------------------------------------------------------

--
-- Table structure for table `extras_items`
--

CREATE TABLE `extras_items` (
  `id` char(36) NOT NULL,
  `extras_id` char(36) NOT NULL,
  `label` varchar(255) NOT NULL,
  `price` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `extras_items`
--

INSERT INTO `extras_items` (`id`, `extras_id`, `label`, `price`) VALUES
('03b4422f-31b6-453c-8216-034b9a3a7811', 'cb85f1ca-7731-4b71-a7a6-27f894c1eb0c', 'BBQ', 2000),
('0fd4989d-83a3-4257-958b-b1ba5661c723', 'ea40ae4a-c669-4ed9-a515-826505b4c260', 'Vanilla', 0),
('17d26b54-0d54-4f1b-a8a4-4b866d93a097', '8b295005-b35f-40bd-a9f3-18b179651b61', 'Cheese', 3000),
('2467878e-8ed5-46d3-b544-9c17862cb83a', 'a58b6643-549d-4fed-9aaf-48edc14ed392', 'Almonds', 4000),
('24ed06ba-d404-43ff-b609-72946cc786d5', 'f5e3d099-106d-4429-9f00-424dec7f6775', 'BBQ', 0),
('26c7a586-1631-4da5-b7c4-8370145019da', 'cb85f1ca-7731-4b71-a7a6-27f894c1eb0c', 'Original', 0),
('2e9a7bba-2840-4082-a7b8-d992aa4ba36a', 'a58b6643-549d-4fed-9aaf-48edc14ed392', 'Chocolate Syrup', 2000),
('2f63fe2d-ac1a-45ab-a87f-667274d404d4', 'ffcef3a1-998b-47d1-a7de-2b5e901c0ba2', '6 Pieces', 0),
('36eb664f-029f-4730-9348-4e4e79d39b4c', '8b295005-b35f-40bd-a9f3-18b179651b61', 'BBQ', 0),
('47273188-4aca-44de-8bb2-ae16b012589e', '60becb96-1452-477c-a671-0d2502292b16', 'Coffee Jelly', 4000),
('47c8f958-666b-4d1d-9f6e-796f3c33573d', '753ce199-a2ee-404b-b69a-a911eb983e2d', '0%', 0),
('48b1b608-783c-4072-955f-9381a996d60a', '753ce199-a2ee-404b-b69a-a911eb983e2d', '50%', 0),
('55cdcfd9-ab78-455c-9839-ade3c17f7959', '8b295005-b35f-40bd-a9f3-18b179651b61', 'Sweet Chili', 0),
('59883cbc-a2ec-49a4-9291-c79f05bb4157', 'd2e7f03b-3a61-4490-80c1-bfbe49f719c8', 'Cold', 0),
('5b547b5a-6e9c-4d0c-a754-015913ab5eeb', '21b74571-bdc8-4190-bf05-a022e8ca3a91', 'Keju', 8000),
('5ef42207-da43-4305-be81-af5c589027f3', '60becb96-1452-477c-a671-0d2502292b16', 'Extra Matcha', 6000),
('66526b38-6a74-4a47-8214-e44e0971cabf', 'ddc62100-2eeb-495a-97f0-75d177daee01', 'Pedas Sedang', 0),
('692c2fa9-703b-4d4e-aaaa-4804e246690c', '21b74571-bdc8-4190-bf05-a022e8ca3a91', 'Sosis', 7000),
('6987d43d-aab5-45fb-9c77-475309f7e3d5', 'ea40ae4a-c669-4ed9-a515-826505b4c260', 'None', 0),
('75d2979a-f9a4-48ba-b186-bb75c3792649', 'ffcef3a1-998b-47d1-a7de-2b5e901c0ba2', '10 Pieces', 12000),
('79a35632-ee8d-44e2-8bdf-b81618eb7b9c', 'f5e3d099-106d-4429-9f00-424dec7f6775', 'Mayo', 0),
('7a967d45-af1a-4a6e-8c59-265c1c02af84', '60becb96-1452-477c-a671-0d2502292b16', 'Boba', 5000),
('7d361b1e-7394-4603-8cbd-ef749037633b', 'a4ea3d2c-ac29-4349-8a95-f80f9b5e4d0b', 'Extra Lemon', 2000),
('8aba1c92-4989-49df-b1cb-4eea36aa3dc8', 'ddd39325-d6d1-456d-aa47-65b2e47e3bf1', 'Cheese Sauce', 4000),
('9a194e53-81dd-49fa-b92d-55ec33470916', 'ddd39325-d6d1-456d-aa47-65b2e47e3bf1', 'Tomato Sauce', 0),
('9e9c77fe-fb20-4184-8679-16bb6a84c61d', '21b74571-bdc8-4190-bf05-a022e8ca3a91', 'Telur', 5000),
('a24919ae-b3bb-438a-bb7e-7131cf76f555', 'a4ea3d2c-ac29-4349-8a95-f80f9b5e4d0b', 'Honey', 3000),
('b67f3020-f3cb-4b0e-868c-2f181dbc3678', 'ddc62100-2eeb-495a-97f0-75d177daee01', 'Pedas Banget', 0),
('c34cb320-c2bd-4054-9577-42dc4dae95b2', 'a4ea3d2c-ac29-4349-8a95-f80f9b5e4d0b', 'Mint Leaves', 2000),
('cb8190ad-145e-4bea-b7e8-ff92308ae2bc', 'cb85f1ca-7731-4b71-a7a6-27f894c1eb0c', 'Cheese', 3000),
('d9d1f0d3-8418-4beb-b07c-7bcd26dcda9d', '753ce199-a2ee-404b-b69a-a911eb983e2d', '100%', 0),
('de6f2194-f6b5-4633-9412-29504dbb34c2', 'f5e3d099-106d-4429-9f00-424dec7f6775', 'Tomat', 0),
('e1981def-8e60-4c88-9e21-f5aa0add822e', 'ddd39325-d6d1-456d-aa47-65b2e47e3bf1', 'Mayonnaise', 2000),
('e607fd97-cbf5-4db5-8497-690456464ea6', 'd2e7f03b-3a61-4490-80c1-bfbe49f719c8', 'Hot', 0),
('ec0e394b-dd5f-4fc4-871f-2e7232805493', 'ea40ae4a-c669-4ed9-a515-826505b4c260', 'Chocolate', 0),
('f998e287-c97d-4055-bf85-3fe4a582eb9f', 'ddc62100-2eeb-495a-97f0-75d177daee01', 'Tidak Pedas', 0),
('fdc90e88-cd5a-4444-bf92-440100ab4949', 'a58b6643-549d-4fed-9aaf-48edc14ed392', 'Whipped Cream', 3000);

-- --------------------------------------------------------

--
-- Table structure for table `food`
--

CREATE TABLE `food` (
  `id` char(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `category_id` varchar(255) NOT NULL,
  `price` int(11) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `food`
--

INSERT INTO `food` (`id`, `name`, `category_id`, `price`, `stock`) VALUES
('170f0325-4590-4f7c-9cfa-f589c91c56d1', 'Chocolate Lava Cake', 'cat-003', 28000, 1),
('5951aa7b-aaae-43ed-851e-01039204b4d7', 'Lemon Tea', 'cat-004', 15000, 40),
('68bf89ff-b575-4513-aafe-5127f57669c4', 'Nasi Goreng', 'cat-001', 35000, 25),
('e0bb12ce-5be3-47cd-8193-c94da1173e24', 'Sosis', 'cat-002', 7500, 0),
('e3f11a6f-eaa3-4bb4-8cff-32d31e8c277b', 'Chicken Nuggets', 'cat-002', 22000, 20),
('f393cd2f-63fb-43a2-ad01-7f30be01f440', 'Iced Matcha Latte', 'cat-004', 26000, 35),
('fe51e4ae-4485-45fa-a74f-fd3354dd110c', 'French Fries', 'cat-002', 18000, 30);

-- --------------------------------------------------------

--
-- Table structure for table `food_category`
--

CREATE TABLE `food_category` (
  `id` varchar(255) NOT NULL,
  `category` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `food_category`
--

INSERT INTO `food_category` (`id`, `category`) VALUES
('cat-003', 'Desserts'),
('cat-004', 'Drinks'),
('cat-001', 'Main Dish'),
('cat-002', 'Snacks');

-- --------------------------------------------------------

--
-- Table structure for table `order_history`
--

CREATE TABLE `order_history` (
  `id` char(36) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `food_id` char(36) NOT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_history`
--

INSERT INTO `order_history` (`id`, `created_at`, `food_id`, `quantity`) VALUES
('5ab3212c-0c71-4c5f-a64d-c979d8a4e162', '2026-07-16 07:21:34', '6a1172cb-acfe-46e5-87e7-5c62d669951c', 3),
('8fe20298-f25d-43bb-8555-173db9057205', '2026-07-16 07:23:56', 'e0bb12ce-5be3-47cd-8193-c94da1173e24', 5);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `extras`
--
ALTER TABLE `extras`
  ADD PRIMARY KEY (`id`),
  ADD KEY `food_id` (`food_id`);

--
-- Indexes for table `extras_items`
--
ALTER TABLE `extras_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `extras_id` (`extras_id`);

--
-- Indexes for table `food`
--
ALTER TABLE `food`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`),
  ADD KEY `category_id` (`category_id`);

--
-- Indexes for table `food_category`
--
ALTER TABLE `food_category`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `category` (`category`);

--
-- Indexes for table `order_history`
--
ALTER TABLE `order_history`
  ADD PRIMARY KEY (`id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `extras`
--
ALTER TABLE `extras`
  ADD CONSTRAINT `extras_ibfk_1` FOREIGN KEY (`food_id`) REFERENCES `food` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `extras_items`
--
ALTER TABLE `extras_items`
  ADD CONSTRAINT `extras_items_ibfk_1` FOREIGN KEY (`extras_id`) REFERENCES `extras` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `food`
--
ALTER TABLE `food`
  ADD CONSTRAINT `food_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `food_category` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
