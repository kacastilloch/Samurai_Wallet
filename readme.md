
# Samurai Wallet - README

## Descripción del Proyecto

**Samurai Wallet** es una aplicación web de gestión financiera personal que permite a los usuarios administrar su dinero de forma segura y sencilla.

## Funcionalidades Principales

- **Autenticación**: Sistema de login y registro de usuarios
- **Dashboard**: Menú principal con acceso a todas las funciones
- **Depósitos**: Realizar depósitos de dinero a la cuenta
- **Transferencias**: Enviar dinero a otros usuarios
- **Historial**: Visualizar todas las transacciones realizadas
- **Contacto**: Formulario para comunicarse con soporte
- **Seguridad**: Cifrado bancario para proteger datos

## Tecnologías Utilizadas

- HTML5 (etiquetas semánticas)
- CSS3
- Bootstrap 5.3.8
- JavaScript (jQuery)
- Google Fonts (Cinzel Decorative, Macondo Swash Caps)

## Estructura del Proyecto

```
Alke_Wallet/
├── index.html
├── pages/ (login, menu, deposit, sendMoney, transaction, contacto)
├── css/ (estilos específicos por página)
├── js/ (lógica de cada funcionalidad)
└── assets/img/ (imágenes)
```
## Credenciales de Login

Para acceder a la aplicación, utiliza las siguientes credenciales:

| **Email** | karina@gmail.com 
| **Contraseña** | 1234

## Flujo de Navegación

```
┌─────────────┐
│  index.html │ (Landing page)
└──────┬──────┘
    │
    ▼
┌─────────────────┐
│  login.html     │ ◄──┐ (Autenticación)
└────────┬────────┘    │
      │             │
    ✓ Login       ✗ Error
      │             │
      │─────────────┘
      │
      ▼
┌──────────────────┐
│  menu.html       │ (Dashboard principal)
└─┬─┬─┬─┬─┬─┬──────┘
  │ │ │ │ │ │
  │ │ │ │ │ └─► contacto.html
  │ │ │ │ │
  │ │ │ │ └─► transaction.html
  │ │ │ │
  │ │ │ └─► sendMoney.html
  │ │ │
  │ │ └─► deposit.html
  │ │
  │ └─► (Logout)
  │
  └─► Cerrar sesión ─► index.html
```


