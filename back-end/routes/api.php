<?php 

use App\Controllers\MenuController;

$router->get('/api/menu', [MenuController::class, 'getMenu']); 

$router->post('/api/make-edit/menu', [MenuController::class, 'makeOrUpdateMenu']);

$router->post('/api/order-menu', [MenuController::class, 'orderMenu']);

$router->delete('/api/delete-menu', [MenuController::class, 'deleteMenu']);