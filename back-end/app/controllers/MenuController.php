<?php

namespace App\Controllers;

use App\Models\Menu;
use Ramsey\Uuid\Uuid;

class MenuController
{
    /**
     * Get all menu 
     * 
     * Fetches all available menu inside of the database
     * which then will be formatted into a JSON format compatible with the front-end
     * and sends it to the front-end afterwards
     * 
     * @return void
     * @throws PDOException if fails
     */
    public function getMenu() : void
    {
        $rows  = Menu::getAllMenu();
        $foods = [];

        foreach ($rows as $row) {
            $foodId   = $row["food_id"];
            $extrasId = $row["extras_id"];

            if (!isset($foods[$foodId])) {
                $foods[$foodId] = [
                    "id"       => $foodId,
                    "name"     => $row["name"],
                    "price"    => (int) $row["price"],
                    "foodtype" => $row["category"],
                    "stock"    => (int) $row["stock"],
                    "extras"   => []
                ];
            }

            if ($extrasId === null) {
                continue;
            }

            if (!isset($foods[$foodId]["extras"][$extrasId])) {
                $foods[$foodId]["extras"][$extrasId] = [
                    "id"         => $extrasId,
                    "food_id"    => $row["extras_food_id"],
                    "title"      => $row["title"],
                    "extrasType" => $row["type"],
                    "items"      => []
                ];
            }

            if ($row["item_id"] !== null) {
                $foods[$foodId]["extras"][$extrasId]["items"][] = [
                    "id"        => $row["item_id"],
                    "extras_id" => $row["item_extras_id"],
                    "label"     => $row["label"],
                    "price"     => (int) $row["item_price"]
                ];
            }
        }

        foreach ($foods as &$food) {
            $food["extras"] = array_values($food["extras"]);
        }

        unset($food);

        $result = array_values($foods);

        header('Content-Type: application/json');

        echo json_encode($result);
    }

    /**
     * Saves or Update a menu
     * 
     * Will save a new menu into the database
     * or update a menu if there's a same menu
     * inside of the database if the id is the same
     * 
     * @return void
     * @throws PDOException if fails
     */
    public function makeOrUpdateMenu() : void 
    {
        header("Content-Type: application/json");

        $json       = file_get_contents("php://input");
        $data       = json_decode($json, true);
        $id         = $data['id'];
        $name       = $data['name'];
        $price      = $data['price'];
        $categoryId = Menu::getCategoryId($data['foodtype']);
        $stock      = $data['stock'];
        $extras     = $data['extras'];

        if (($id === "") || 
            ($id === null)) {
            $id = Uuid::uuid4()->toString();
        }

        Menu::saveMenu(array(
            "id"          => $id, 
            "name"        => $name, 
            "category_id" => $categoryId, 
            "price"       => $price, 
            "stock"       => $stock
        ));

        foreach($extras as $extra) {
            $extraId    = $extra['id'];
            $extraTitle = $extra['title'];
            $extraType  = $extra['extrasType'];
            $extraItems = $extra['items'];

            if ($extraId === "" || $extraId === null) {
                $extraId = Uuid::uuid4()->toString();
            } 

            Menu::saveMenuExtras(array(
                "id"      => $extraId, 
                "food_id" => $id, 
                "title"   => $extraTitle, 
                "type"    => $extraType));

            foreach($extraItems as $item) {
                $itemsId    = $item['id'];
                $itemsLabel = $item['label'];
                $itemsPrice = $item['price'];

                if (($itemsId === "") || 
                    ($itemsId === null)) {
                    $itemsId = Uuid::uuid4()->toString();
                }

                Menu::saveMenuExtrasItems(array(
                    "id"        => $itemsId, 
                    "extras_id" => $extraId, 
                    "label"     => $itemsLabel, 
                    "price"     => $itemsPrice
                ));
            }
        }
        
        header("Content-Type: application/json");

        echo json_encode([
            "success" => true,
        ]);
    }

    /**
     * Order Menu
     * 
     * Will update the stock based on the amount of order
     * and saves the order history into the database
     * 
     * @return void
     * @throws PDOException if fails
     */
    public function orderMenu() : void
    {
        header("Content-Type: application/json");

        $json   = file_get_contents("php://input");
        $orders = json_decode($json, true);

        foreach ($orders as $order) {
            Menu::saveHistoryOrder([
                "id"        => Uuid::uuid4()->toString(),
                "food_id"   => $order["id"],
                "quantity"  => $order["quantity"]
            ]);

            Menu::updateMenuStock($order);
        }

        echo json_encode([
            "success" => true
        ]);
    }

    /** 
     * Delete Menu
     * 
     * Will remove a menu completely off from the database
     * using the foodId
     * 
     * @return void
     * @throws PDOException if fails
     */
    public function deleteMenu() : void
    {
        header("Content-Type: application/json");

        $json = file_get_contents("php://input");
        $id   = json_decode($json, true); 

        Menu::deleteMenu($id);

        echo json_encode([
            "success" => true
        ]);
    }
}