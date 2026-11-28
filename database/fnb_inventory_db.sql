-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 27, 2026 at 06:54 PM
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
-- Database: `fnb_inventory_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `batch`
--

CREATE TABLE `batch` (
  `BatchID` int(11) NOT NULL,
  `ProductID` int(11) NOT NULL,
  `AddedByUserID` int(11) DEFAULT NULL,
  `Quantity` int(11) NOT NULL,
  `DateReceived` date NOT NULL,
  `ExpirationDate` date NOT NULL,
  `Status` enum('active','expired','disposed') NOT NULL DEFAULT 'active',
  `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `batch`
--

INSERT INTO `batch` (`BatchID`, `ProductID`, `AddedByUserID`, `Quantity`, `DateReceived`, `ExpirationDate`, `Status`, `CreatedAt`) VALUES
(1, 2, 1, 12, '2026-11-08', '2026-11-20', 'active', '2026-11-28 00:48:09.434070'),
(2, 4, 1, 5, '2026-10-29', '2026-11-25', 'active', '2026-11-28 00:48:09.438660'),
(3, 2, 1, 24, '2026-11-23', '2026-12-02', 'active', '2026-11-28 00:48:09.440439'),
(4, 1, 1, 50, '2026-11-25', '2026-12-05', 'active', '2026-11-28 00:48:09.442119'),
(5, 1, 1, 40, '2026-11-27', '2026-12-12', 'active', '2026-11-28 00:48:09.444067'),
(6, 3, 1, 60, '2026-11-26', '2027-01-27', 'active', '2026-11-28 00:48:09.445911'),
(7, 1, 3, 60, '2026-11-28', '2026-12-03', 'active', '2026-11-28 01:42:34.030465');

-- --------------------------------------------------------

--
-- Table structure for table `category`
--

CREATE TABLE `category` (
  `CategoryID` int(11) NOT NULL,
  `CategoryName` varchar(100) NOT NULL,
  `Description` text DEFAULT NULL,
  `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `category`
--

INSERT INTO `category` (`CategoryID`, `CategoryName`, `Description`, `CreatedAt`) VALUES
(1, 'Dairy', 'Milk, cheese, and yogurt', '2026-11-28 00:48:09.392679'),
(2, 'Beverages', 'Juices and bottled drinks', '2026-11-28 00:48:09.396179'),
(3, 'Dry Goods', 'Rice, flour, and sugar', '2026-11-28 00:48:09.400293');

-- --------------------------------------------------------

--
-- Table structure for table `expirationalert`
--

CREATE TABLE `expirationalert` (
  `AlertID` int(11) NOT NULL,
  `BatchID` int(11) NOT NULL,
  `UserID` int(11) NOT NULL,
  `AlertType` enum('expired','near_expiration') NOT NULL,
  `Message` varchar(255) NOT NULL,
  `EmailSent` tinyint(4) NOT NULL DEFAULT 0,
  `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `product`
--

CREATE TABLE `product` (
  `ProductID` int(11) NOT NULL,
  `ProductName` varchar(150) NOT NULL,
  `Unit` varchar(30) NOT NULL,
  `ReorderLevel` int(11) NOT NULL DEFAULT 0,
  `CategoryID` int(11) DEFAULT NULL,
  `SupplierID` int(11) DEFAULT NULL,
  `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product`
--

INSERT INTO `product` (`ProductID`, `ProductName`, `Unit`, `ReorderLevel`, `CategoryID`, `SupplierID`, `CreatedAt`) VALUES
(1, 'Fresh Milk 1L', 'liters', 20, 1, 1, '2026-11-28 00:48:09.417862'),
(2, 'Orange Juice 500ml', 'pcs', 30, 2, 2, '2026-11-28 00:48:09.423356'),
(3, 'Cheddar Cheese 200g', 'pcs', 15, 1, 1, '2026-11-28 00:48:09.427103'),
(4, 'Brown Sugar 1kg', 'kg', 10, 3, 2, '2026-11-28 00:48:09.428702');

-- --------------------------------------------------------

--
-- Table structure for table `supplier`
--

CREATE TABLE `supplier` (
  `SupplierID` int(11) NOT NULL,
  `SupplierName` varchar(150) NOT NULL,
  `ContactNumber` varchar(20) DEFAULT NULL,
  `Email` varchar(150) DEFAULT NULL,
  `Address` varchar(255) DEFAULT NULL,
  `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `supplier`
--

INSERT INTO `supplier` (`SupplierID`, `SupplierName`, `ContactNumber`, `Email`, `Address`, `CreatedAt`) VALUES
(1, 'FreshFarm Trading', '09171234567', 'sales@freshfarm.ph', 'Imus, Cavite', '2026-11-28 00:48:09.405552'),
(2, 'CoolSip Distributors', '09181234567', 'orders@coolsip.ph', 'Bacoor, Cavite', '2026-11-28 00:48:09.409448');

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `UserID` int(11) NOT NULL,
  `FullName` varchar(100) NOT NULL,
  `Email` varchar(150) NOT NULL,
  `Password` varchar(255) NOT NULL,
  `Role` enum('admin','manager','staff') NOT NULL DEFAULT 'staff',
  `CreatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`UserID`, `FullName`, `Email`, `Password`, `Role`, `CreatedAt`) VALUES
(1, 'Admin User', 'admin@fnb.com', '$2a$10$Y/bL36bYZIaDyoibwI4vt.tPRPCwpPnYWawn8UFifiYlBGfzTneye', 'admin', '2026-11-28 00:48:09.068672'),
(2, 'Manager User', 'manager@fnb.com', '$2a$10$SbWrxoDGk8y2SBCrJi/U7.4003B.wV/FS4huCUbkuY5eoms5.DsfG', 'manager', '2026-11-28 00:48:09.256279'),
(3, 'Staff User', 'staff@fnb.com', '$2a$10$sf6kO1C7lZKqFuE/Sk0v7.coxofujZSahnoAcLCaRdGGjfr8QU.Ve', 'staff', '2026-11-28 00:48:09.381905'),
(4, 'Test Staff', 'test.1795801137@cafe.com', '$2a$10$WIxuJQbDxU88h7Eyakrf5.Mde1v9WzJ/IbUMj5bNjt3x9AisEy4BG', 'staff', '2026-11-28 01:38:59.364418'),
(5, 'Max Zurbano', 'Max@cafe.com', '$2a$10$DbIcunCw/peUz632oQ/9BuKWfg/zAewDbpFxRxpM.Ws6/O7CVZZS6', 'staff', '2026-11-28 01:39:23.663913');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `batch`
--
ALTER TABLE `batch`
  ADD PRIMARY KEY (`BatchID`),
  ADD KEY `FK_bd8d4f2b8fd78175533e895e6a5` (`ProductID`),
  ADD KEY `FK_346d4bd3354943c9fe1cb9f3955` (`AddedByUserID`);

--
-- Indexes for table `category`
--
ALTER TABLE `category`
  ADD PRIMARY KEY (`CategoryID`);

--
-- Indexes for table `expirationalert`
--
ALTER TABLE `expirationalert`
  ADD PRIMARY KEY (`AlertID`),
  ADD KEY `FK_9836cd10121a303c30523b42e4d` (`BatchID`),
  ADD KEY `FK_fafc8056b8a8c63b8a69feb0bcd` (`UserID`);

--
-- Indexes for table `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`ProductID`),
  ADD KEY `FK_4f1d9409f4a42d246a84803e565` (`CategoryID`),
  ADD KEY `FK_545380fdfe5658c0eb30c1e5efa` (`SupplierID`);

--
-- Indexes for table `supplier`
--
ALTER TABLE `supplier`
  ADD PRIMARY KEY (`SupplierID`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`UserID`),
  ADD UNIQUE KEY `IDX_b7eee57d84fb7ed872e660197f` (`Email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `batch`
--
ALTER TABLE `batch`
  MODIFY `BatchID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `category`
--
ALTER TABLE `category`
  MODIFY `CategoryID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `expirationalert`
--
ALTER TABLE `expirationalert`
  MODIFY `AlertID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `product`
--
ALTER TABLE `product`
  MODIFY `ProductID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `supplier`
--
ALTER TABLE `supplier`
  MODIFY `SupplierID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `UserID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `batch`
--
ALTER TABLE `batch`
  ADD CONSTRAINT `FK_346d4bd3354943c9fe1cb9f3955` FOREIGN KEY (`AddedByUserID`) REFERENCES `user` (`UserID`) ON DELETE SET NULL ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_bd8d4f2b8fd78175533e895e6a5` FOREIGN KEY (`ProductID`) REFERENCES `product` (`ProductID`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `expirationalert`
--
ALTER TABLE `expirationalert`
  ADD CONSTRAINT `FK_9836cd10121a303c30523b42e4d` FOREIGN KEY (`BatchID`) REFERENCES `batch` (`BatchID`) ON DELETE CASCADE ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_fafc8056b8a8c63b8a69feb0bcd` FOREIGN KEY (`UserID`) REFERENCES `user` (`UserID`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `product`
--
ALTER TABLE `product`
  ADD CONSTRAINT `FK_4f1d9409f4a42d246a84803e565` FOREIGN KEY (`CategoryID`) REFERENCES `category` (`CategoryID`) ON DELETE SET NULL ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_545380fdfe5658c0eb30c1e5efa` FOREIGN KEY (`SupplierID`) REFERENCES `supplier` (`SupplierID`) ON DELETE SET NULL ON UPDATE NO ACTION;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
