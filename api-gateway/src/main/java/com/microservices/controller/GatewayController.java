package com.microservices.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"}, maxAge = 3600)
public class GatewayController {

    @Autowired
    private RestTemplate restTemplate;

    private String getServiceUrl(String serviceName) {
        // Usar el nombre del servicio directamente con loadbalancer
        return "http://" + serviceName;
    }

    private ResponseEntity<?> buildCorsResponse(ResponseEntity<?> response) {
        HttpHeaders headers = new HttpHeaders();
        headers.add("Access-Control-Allow-Origin", "http://localhost:5173");
        headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        headers.add("Access-Control-Allow-Headers", "*");
        headers.add("Access-Control-Allow-Credentials", "true");
        headers.add("Access-Control-Max-Age", "3600");
        
        return ResponseEntity.status(response.getStatusCode())
                .headers(headers)
                .body(response.getBody());
    }

    private ResponseEntity<?> buildCorsErrorResponse(String error) {
        HttpHeaders headers = new HttpHeaders();
        headers.add("Access-Control-Allow-Origin", "http://localhost:5173");
        headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        headers.add("Access-Control-Allow-Headers", "*");
        headers.add("Access-Control-Allow-Credentials", "true");
        
        return ResponseEntity.status(500)
                .headers(headers)
                .body("Error: " + error);
    }

    // Manejar OPTIONS para todas las rutas de categorías
    @RequestMapping(value = {"/categorias", "/categorias/**"}, method = RequestMethod.OPTIONS)
    public ResponseEntity<?> optionsCategorias() {
        HttpHeaders headers = new HttpHeaders();
        headers.add("Access-Control-Allow-Origin", "http://localhost:5173");
        headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        headers.add("Access-Control-Allow-Headers", "*");
        headers.add("Access-Control-Allow-Credentials", "true");
        headers.add("Access-Control-Max-Age", "3600");
        return ResponseEntity.ok().headers(headers).build();
    }

    // Proxy para Categorías - GET todas
    @GetMapping("/categorias")
    public ResponseEntity<?> getCategorias() {
        return proxyRequest("categoria-service", "/api/categorias", HttpMethod.GET, null, null);
    }

    // Proxy para Categorías - GET por ID
    @GetMapping("/categorias/{id}")
    public ResponseEntity<?> getCategoriaById(@PathVariable String id) {
        return proxyRequest("categoria-service", "/api/categorias/" + id, HttpMethod.GET, null, null);
    }

    // Proxy para Categorías - POST
    @PostMapping("/categorias")
    public ResponseEntity<?> createCategoria(@RequestBody Object body) {
        return proxyRequest("categoria-service", "/api/categorias", HttpMethod.POST, body, null);
    }

    // Proxy para Categorías - PUT
    @PutMapping("/categorias/{id}")
    public ResponseEntity<?> updateCategoria(@PathVariable String id, @RequestBody Object body) {
        return proxyRequest("categoria-service", "/api/categorias/" + id, HttpMethod.PUT, body, null);
    }

    // Proxy para Categorías - DELETE
    @DeleteMapping("/categorias/{id}")
    public ResponseEntity<?> deleteCategoria(@PathVariable String id) {
        return proxyRequest("categoria-service", "/api/categorias/" + id, HttpMethod.DELETE, null, null);
    }

    // Método genérico para hacer proxy
    private ResponseEntity<?> proxyRequest(String serviceName, String path, HttpMethod method, Object body, HttpHeaders headers) {
        try {
            String serviceUrl = getServiceUrl(serviceName);
            String url = serviceUrl + path;
            
            HttpHeaders httpHeaders = headers != null ? headers : new HttpHeaders();
            httpHeaders.set("Content-Type", "application/json");
            HttpEntity<Object> entity = new HttpEntity<>(body, httpHeaders);
            
            // HttpMethod nunca será null aquí ya que siempre pasamos un valor válido
            @SuppressWarnings("null")
            ResponseEntity<?> response = restTemplate.exchange(url, method, entity, Object.class);
            return buildCorsResponse(response);
        } catch (Exception e) {
            e.printStackTrace();
            return buildCorsErrorResponse(e.getMessage());
        }
    }

    // Manejar OPTIONS para todas las rutas de productos
    @RequestMapping(value = {"/productos", "/productos/**"}, method = RequestMethod.OPTIONS)
    public ResponseEntity<?> optionsProductos() {
        HttpHeaders headers = new HttpHeaders();
        headers.add("Access-Control-Allow-Origin", "http://localhost:5173");
        headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        headers.add("Access-Control-Allow-Headers", "*");
        headers.add("Access-Control-Allow-Credentials", "true");
        headers.add("Access-Control-Max-Age", "3600");
        return ResponseEntity.ok().headers(headers).build();
    }

    // Proxy para Productos - GET todas
    @GetMapping("/productos")
    public ResponseEntity<?> getProductos() {
        return proxyRequest("producto-service", "/api/productos", HttpMethod.GET, null, null);
    }

    // Proxy para Productos - GET por ID
    @GetMapping("/productos/{id}")
    public ResponseEntity<?> getProductoById(@PathVariable String id) {
        return proxyRequest("producto-service", "/api/productos/" + id, HttpMethod.GET, null, null);
    }

    // Proxy para Productos - POST
    @PostMapping("/productos")
    public ResponseEntity<?> createProducto(@RequestBody Object body) {
        return proxyRequest("producto-service", "/api/productos", HttpMethod.POST, body, null);
    }

    // Proxy para Productos - PUT
    @PutMapping("/productos/{id}")
    public ResponseEntity<?> updateProducto(@PathVariable String id, @RequestBody Object body) {
        return proxyRequest("producto-service", "/api/productos/" + id, HttpMethod.PUT, body, null);
    }

    // Proxy para Productos - DELETE
    @DeleteMapping("/productos/{id}")
    public ResponseEntity<?> deleteProducto(@PathVariable String id) {
        return proxyRequest("producto-service", "/api/productos/" + id, HttpMethod.DELETE, null, null);
    }
}

