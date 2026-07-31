<?php

namespace App\Controllers;

use App\Models\Menu;

use Ramsey\Uuid\Uuid;

class MenuController
{
    public function getMenu()
    {
        $rows = Menu::getAllMenu();

        $foods = [];

        foreach ($rows as $row) {

            $foodId = $row["food_id"];
            $extrasId = $row["extras_id"];

            if (!isset($foods[$foodId])) {
                $foods[$foodId] = [
                    "id" => $foodId,
                    "name" => $row["name"],
                    "price" => (int) $row["price"],
                    "foodtype" => $row["category"],
                    "stock" => (int) $row["stock"],
                    "extras" => []
                ];
            }

            if ($extrasId === null) {
                continue;
            }

            if (!isset($foods[$foodId]["extras"][$extrasId])) {
                $foods[$foodId]["extras"][$extrasId] = [
                    "id" => $extrasId,
                    "food_id" => $row["extras_food_id"],
                    "title" => $row["title"],
                    "extrasType" => $row["type"],
                    "items" => []
                ];
            }

            if ($row["item_id"] !== null) {
                $foods[$foodId]["extras"][$extrasId]["items"][] = [
                    "id" => $row["item_id"],
                    "extras_id" => $row["item_extras_id"],
                    "label" => $row["label"],
                    "price" => (int) $row["item_price"]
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

    public function makeOrUpdateMenu()
    {
        header("Content-Type: application/json");

        $json = file_get_contents("php://input");
        $data = json_decode($json, true);

        $id = $data['id'];
        $name = $data['name'];
        $price = $data['price'];
        $categoryId = Menu::getCategoryId($data['foodtype']);
        $stock = $data['stock'];
        $extras = $data['extras'];

        if ($id === "" || $id === null) {
            $id = Uuid::uuid4()->toString();
        }

        Menu::saveMenu(array("id"=>$id, "name"=>$name, "category_id"=>$categoryId, "price"=>$price, "stock"=>$stock));

        foreach($extras as $extra) {
            $extra_id = $extra['id'];
            $extra_title = $extra['title'];
            $extra_type = $extra['extrasType'];
            $extra_items = $extra['items'];

            if ($extra_id === "" || $extra_id === null) {
                $extra_id = Uuid::uuid4()->toString();
            } 

            Menu::saveMenuExtras(array("id"=>$extra_id, "food_id"=>$id, "title"=>$extra_title, "type"=>$extra_type));

            foreach($extra_items as $item) {
                $items_id = $item['id'];
                $items_label = $item['label'];
                $items_price = $item['price'];

                if ($items_id === "" || $items_id === null) {
                    $items_id = Uuid::uuid4()->toString();
                }

                Menu::saveMenuExtrasItems(array("id"=>$items_id, "extras_id"=>$extra_id, "label"=>$items_label, "price"=>$items_price));
            }
        }
        
        header("Content-Type: application/json");
        echo json_encode([
            "success" => true,
        ]);
    }

    public function orderMenu()
    {
        header("Content-Type: application/json");

        $json = file_get_contents("php://input");
        $orders = json_decode($json, true);

        foreach ($orders as $order) {

            Menu::saveHistoryOrder([
                "id" => Uuid::uuid4()->toString(),
                "food_id" => $order["id"],
                "quantity" => $order["quantity"]
            ]);

            Menu::updateMenuStock($order);
        }

        echo json_encode([
            "success" => true
        ]);
    }

    public function deleteMenu()
    {
        header("Content-Type: application/json");

        $json = file_get_contents("php://input");
        $id = json_decode($json, true); 

        Menu::deleteMenu($id);

        echo json_encode([
            "success" => true
        ]);
    }
}