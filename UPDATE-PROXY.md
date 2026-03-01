# 🔄 Actualizar Proxy en Cloudflare

## ⚠️ IMPORTANTE: Debes actualizar el código del proxy

Para que funcione el selector Mobile/Desktop, necesitas actualizar el código en Cloudflare Workers.

## 📋 Pasos Rápidos (2 minutos)

### 1. Ve a Cloudflare Workers

```
https://dash.cloudflare.com/
→ Workers & Pages
→ Selecciona tu worker (visor)
→ Click "Edit Code"
```

### 2. Reemplaza TODO el código

```
1. Selecciona TODO el código actual (Ctrl+A / Cmd+A)
2. Bórralo (Delete)
3. Abre el archivo: proxy-worker.js
4. Copia TODO el código
5. Pégalo en el editor de Cloudflare
6. Click "Save and Deploy"
```

### 3. ¡Listo!

Ahora el visor podrá cambiar entre modo Mobile y Desktop.

## 🎯 Qué hace el nuevo código

### User-Agent Mobile:

```
Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X)
AppleWebKit/605.1.15 (KHTML, like Gecko)
Version/14.1.2 Mobile/15E148 Safari/604.1
```

Los sitios web pensarán que estás visitando desde un iPhone.

### User-Agent Desktop:

```
Mozilla/5.0 (Windows NT 10.0; Win64; x64)
AppleWebKit/537.36 (KHTML, like Gecko)
Chrome/120.0.0.0 Safari/537.36
```

Los sitios web pensarán que estás visitando desde Chrome en Windows.

## 🧪 Cómo Probar

1. Abre el visor
2. Carga un sitio: `twitter.com` o `instagram.com`
3. Haz click en "📱 Mobile"
4. El sitio se recargará en versión mobile
5. Haz click en "🖥️ Desktop"
6. El sitio se recargará en versión desktop

## ⚡ Diferencias Visuales

**Modo Desktop:**

- Layout completo de escritorio
- Menús laterales
- Más columnas
- Diseño horizontal

**Modo Mobile:**

- Layout adaptado a móvil
- Menú hamburguesa
- Una columna
- Diseño vertical
- Botones más grandes

## 📱 Sitios que se ven MUY diferente

Prueba estos para ver la diferencia:

- `twitter.com` - Cambia completamente
- `instagram.com` - Versión mobile vs desktop
- `facebook.com` - Layout diferente
- `reddit.com` - Mobile es muy diferente
- `youtube.com` - Sidebar vs mobile

---

**¿Ya actualizaste el proxy?** ¡Prueba el selector Mobile/Desktop! 🚀
