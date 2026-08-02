<?php

namespace App\Models;

use App\Core\Database;
use PDO;

class Menu
{

    public static function getAllMenu(): array
    {
        $db   = Database::connection();

        $stmt = $db->query(
            "SELECT" .
                "f.id AS food_id," .
                "f.name," .
                "f.price, " .
                "f.stock, " .
                "fc.category, " .
                "e.id AS extras_id, " .
                "e.food_id AS extras_food_id, ".
                "e.title, " .
                "e.type, " .

                "ei.id AS item_id, " .
                "ei.extras_id AS item_extras_id, " . 
                "ei.label, " .
                "ei.price AS item_price " .
            "FROM food f " .
            "JOIN food_category fc " .
                "ON f.category_id = fc.id " .
            "LEFT JOIN extras e " .
                "ON f.id = e.food_id " .
            "LEFT JOIN extras_items ei " .
                "ON e.id = ei.extras_id " .
            "ORDER BY " .
                "f.name, " .
                "e.id, ".
                "ei.id; "   
        );

        return $stmt->fetchAll();
    }

    public static function saveMenu(array $menu): void
    {
        $db   = Database::connection();

        $stmt = $db->prepare(
            "INSERT INTO food( " .
                "id, " .
                "name, " .
                "category_id, " .
                "price, " .
                "stock " .
            ") " .
            "VALUES ( " .
                ":id, " .
                ":name, " .
                ":category_id, " . 
                ":price, " .
                ":stock " .
            ") " .
            "ON DUPLICATE KEY UPDATE " .
                "name = VALUES(name), " .
                "category_id = VALUES(category_id), " .
                "price = VALUES(price), " .
                "stock = VALUES(stock) " 
        );

        $stmt->execute([
            ":id"          => $menu["id"],
            ":name"        => $menu["name"],
            ":category_id" => $menu["category_id"],
            ":price"       => $menu["price"],
            ":stock"       => $menu["stock"],
        ]);
    }

    public static function saveMenuExtras(array $extra): void
    {
        $db   = Database::connection();

        $stmt = $db->prepare(
            "INSERT INTO extras( " .
                "id, " .
                "food_id, " .
                "title, " .
                "type " .
            ") " .
            "VALUES ( " .
                ":id, " .
                ":food_id, " .
                ":title, " .
                ":type " .
            ") " .
            "ON DUPLICATE KEY UPDATE " .
                "title = VALUES(title), " . 
                "type = VALUES(type) " 
        );

        $stmt->execute([
            ":id"      => $extra["id"],
            ":food_id" => $extra["food_id"],
            ":title"   => $extra["title"],
            ":type"    => $extra["type"],
        ]);
    }

    public static function saveMenuExtrasItems(array $item): void
    {
        $db = Database::connection();

        $stmt = $db->prepare(
            "INSERT INTO extras_items ( " .
                "id, " . 
                "extras_id, " .
                "label, " .
                "price " .
            ") " .
            "VALUES ( " .
                ":id, " .
                ":extras_id, " .
                ":label, " .
                ":price " .
            ") " .
            "ON DUPLICATE KEY UPDATE " . 
                "label = VALUES(label), " .
                "price = VALUES(price) " 
        );

        $stmt->execute([
            ":id" => $item["id"],
            ":extras_id" => $item["extras_id"],
            ":label" => $item["label"],
            ":price" => $item["price"],
        ]);
    }

    public static function getCategoryId(string $categoryName): string
    {
        $db   = Database::connection();

        $stmt = $db->prepare(
            "SELECT id " . 
            "FROM food_category " .
            "WHERE category = :category " 
        );

        $stmt->execute([
            ":category" => $categoryName
        ]);

        $categoryId = $stmt->fetchColumn();

        return $categoryId;
    }

    public static function saveHistoryOrder(array $order): void
    {
        $db   = Database::connection();

        $stmt = $db->prepare(
            "INSERT INTO order_history ( " .
                "id, " .
                "food_id, " .
                "quantity " .
            ") " . 
            "VALUES ( " .
                ":id, " . 
                ":food_id, " .
                ":quantity " .
            ") " 
        );

        $stmt->execute([
            ":id" => $order["id"],
            ":food_id" => $order["food_id"],
            ":quantity" => $order["quantity"]
        ]);
    }

    public static function updateMenuStock(array $order): void
    {
        $db   = Database::connection();

        $stmt = $db->prepare(
            "UPDATE food " .
            "SET stock = stock - :quantity " .
            "WHERE id = :food_id " 
        );

        $stmt->execute([
            ":quantity" => $order["quantity"],
            ":food_id" => $order["id"]
        ]);
    }

    public static function deleteMenu(string $id): void
    {
        $db = Database::connection();

        $stmt = $db->prepare(
            "DELETE FROM food " .
            "WHERE id = :id " 
        );

        $stmt->execute([
            ":id" => $id
        ]);
    }
}