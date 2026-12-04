# ePWA bridge reference 3.0

Every method, event, error and permission a Pier app can use. Generated from the machine-readable spec the runtime is tested against, so this page cannot drift from the code.

Types are wire types: `string`, `number`, `integer`, `boolean`, `bytes` (`{data, encoding}`), `handle` (`{id, name, kind}`). The result column is what the method returns **before** the `window.epwa` wrapper unpacks it — `epwa.fs.list` hands your code `items`, not the whole object.

## Envelope

Every call is one message in, one message out.

- **request**: `{ id: number, method: string, params: object }`
- **result**: `{ id: number, ok: true, result: object }`
- **error**: `{ id: number, ok: false, error: { code: string, message: string } }`

Binary values travel as `{data, encoding}` with `encoding` either `utf8` or `base64`; the wrapper turns base64 into a `Uint8Array` and back. A missing value is an explicit `null`, never an omitted key.

## Window methods

Available without any manifest permission.

#### `epwa.ping`

Liveness check of the bridge.

Result
: { pong: boolean }

#### `epwa.getInfo`

Runtime, API version, platform and capabilities.

Result
: { runtime: string, apiVersion: string, platform: string, host: string, osVersion: string, capabilities: string[], profiles: string[], permissions: string[], mode: `dev` \| `app` \| `pier` }

#### `epwa.setDragRegions`

Push the page's --app-region rectangles to the host.

Parameters
: `drag`?: [Rect](#rect)[], `noDrag`?: [Rect](#rect)[]

Result
: { count: integer }

#### `epwa.drag.setSources`

Declare the page areas that can be dragged out of the window.

Parameters
: `sources`?: [DragSource](#dragsource)[]

Result
: { count: integer }

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.getTrafficLights`

Current traffic-light buttons state.

Result
: [TrafficLights](#trafficlights)

#### `epwa.setTrafficLights`

Move, hide or recolor the traffic-light buttons.

Parameters
: `visible`?: boolean, `offsetX`?: number, `offsetY`?: number, `color`?: `light` \| `dark` \| `auto`

Result
: [TrafficLights](#trafficlights)

Errors
: `E_BAD_PARAMS`, `E_UNSUPPORTED`

#### `epwa.getTitlebarArea`

Titlebar area in CSS px (like env(titlebar-area-*)).

Result
: [Rect](#rect)

#### `epwa.getWindowState`

Focus, zoom, fullscreen and size of the window.

Result
: [WindowState](#windowstate)

#### `epwa.maximize`

Zoom the window to the visible screen frame.

Result
: {}

#### `epwa.unmaximize`

Return the window to its pre-zoom frame.

Result
: {}

#### `epwa.minimize`

Miniaturize the window into the Dock.

Result
: {}

#### `epwa.close`

Close the window; force: true bypasses the close guard.

Parameters
: `force`?: boolean = `false`

Result
: { closed: boolean }

#### `epwa.setCloseGuard`

Intercept window close and ⌘Q; the page gets close-request.

Parameters
: `enabled`?: boolean = `false`

Result
: { enabled: boolean }

#### `epwa.setBackgroundMode`

Closing the window hides it; the process keeps running.

Parameters
: `enabled`?: boolean = `false`

Result
: { enabled: boolean }

#### `epwa.showWindow`

Show a hidden or minimized window and activate the app.

Result
: {}

#### `epwa.setMenu`

Page menus inserted into the main menu bar.

Parameters
: `menus`?: [MenuSpec](#menuspec)[]

Result
: { count: integer }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.setDockMenu`

Dock icon menu.

Parameters
: `items`?: [MenuItem](#menuitem)[]

Result
: { count: integer }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.setWindowSize`

Content size in points; the top-left corner stays put.

Parameters
: `width`: number, `height`: number, `animate`?: boolean = `true`

Result
: { width: number, height: number }

Errors
: `E_BAD_PARAMS`

#### `epwa.setMinWindowSize`

Minimum content size (480×320 by default).

Parameters
: `width`: number, `height`: number

Result
: { width: number, height: number }

Errors
: `E_BAD_PARAMS`

#### `epwa.useWindowFrame`

Window position slot: each mode remembers its own frame.

Parameters
: `name`?: string, `width`?: number, `height`?: number, `animate`?: boolean = `true`

Result
: { name: string }

Errors
: `E_BAD_PARAMS`

#### `epwa.setAlwaysOnTop`

Keep the window above the others.

Parameters
: `enabled`?: boolean = `false`

Result
: { enabled: boolean }

#### `epwa.setFullScreen`

Native full screen; fires fullscreenenter/exit.

Parameters
: `enabled`?: boolean = `false`

Result
: { enabled: boolean }

#### `epwa.setDockIcon`

Dock icon from a page image; '' resets it.

Parameters
: `url`?: string

Result
: { reset: boolean }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.setStatusItem`

Menu bar item; null removes it.

Parameters
: `item`?: [StatusItemSpec](#statusitemspec) \| null

Result
: { visible: boolean }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.setWindowMaterial`

Window glass material; null is an ordinary opaque window.

Parameters
: `material`?: `hud` \| `popover` \| `menu` \| `sidebar` \| `sheet` \| `titlebar` \| `headerView` \| `underWindow` \| `windowBackground` \| `contentBackground` \| `fullScreenUI` \| `tooltip` \| `clear` \| null, `appearance`?: `auto` \| `dark` \| `light` = `"auto"`

Result
: { material: string \| null }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.getWindowCorners`

Current corner radius and the system one.

Result
: { radius: number \| null, systemRadius: number }

Errors
: `E_UNAVAILABLE`

#### `epwa.setWindowCorners`

Round the window corners; 'system' or null restores the system shape.

Parameters
: `radius`?: number \| `system` \| null

Result
: { radius: number \| null, systemRadius: number }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.setDockProgress`

Progress bar over the Dock icon; null removes it.

Parameters
: `value`?: number \| null, `color`?: string

Result
: { value: number \| null }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.setGlobalShortcuts`

System-wide hotkeys; the set is replaced as a whole.

Parameters
: `shortcuts`?: [ShortcutSpec](#shortcutspec)[]

Result
: { registered: string[], failed: string[] }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.showContextMenu`

Native context menu at a page point; resolves after it closes.

Parameters
: `items`?: [MenuItem](#menuitem)[], `x`?: number = `0`, `y`?: number = `0`

Result
: { id: string \| null }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.copyToClipboard`

Put text on the general pasteboard.

Parameters
: `text`: string

Result
: { length: integer }

Errors
: `E_BAD_PARAMS`

#### `epwa.haptic`

Force Touch trackpad feedback.

Parameters
: `pattern`?: `generic` \| `alignment` \| `levelChange` \| `level` = `"generic"`

Result
: { pattern: string }

Errors
: `E_BAD_PARAMS`

#### `epwa.setAbout`

Page additions to the About panel.

Parameters
: `details`?: string[], `links`?: [AboutLink](#aboutlink)[], `accent`?: string

Result
: { details: integer, links: integer }

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.print`

System print dialog for the page.

Result
: {}

Errors
: `E_UNAVAILABLE`

#### `epwa.setFindHandling`

The page takes ⌘F for its own search; reset to false on navigation.

Parameters
: `page`?: boolean = `false`

Result
: { page: boolean }

#### `epwa.setSettingsHandling`

Standard “Settings…” (⌘,) item in the app menu; choosing it sends the settings event.

Parameters
: `enabled`?: boolean = `false`

Result
: { enabled: boolean }

#### `epwa.setNavigationGestures`

Two-finger back/forward swipes; off by default.

Parameters
: `enabled`?: boolean = `false`

Result
: { enabled: boolean }

## Native modules

### `permissions.*`

What the manifest declares and what the user allowed.

No manifest permission needed.

#### `epwa.permissions.query`

State of one permission without asking the user.

Parameters
: `name`: string

Result
: [PermissionState](#permissionstate)

Errors
: `E_BAD_PARAMS`

#### `epwa.permissions.request`

Ask for consent up front (for permissions that have a question).

Parameters
: `name`: string

Result
: [PermissionState](#permissionstate)

Errors
: `E_BAD_PARAMS`

#### `epwa.permissions.list`

All known permissions with their states.

Result
: { permissions: [PermissionState](#permissionstate)[] }

### `dialog.*`

System sheets: message, confirmation, text input, open and save panels.

No manifest permission needed.

#### `epwa.dialog.alert`

Message with up to 4 buttons.

Parameters
: `title`?: string, `message`?: string, `style`?: `info` \| `warning` \| `critical` = `"info"`, `buttons`?: string[]

Result
: { button: integer }

Errors
: `E_BAD_PARAMS`

#### `epwa.dialog.confirm`

Yes/no question.

Parameters
: `title`?: string, `message`?: string, `ok`?: string, `cancel`?: string, `destructive`?: boolean = `false`

Result
: { confirmed: boolean }

Errors
: `E_BAD_PARAMS`

#### `epwa.dialog.prompt`

Single-line text input.

Parameters
: `title`?: string, `message`?: string, `defaultValue`?: string, `placeholder`?: string, `secure`?: boolean = `false`

Result
: { value: string \| null }

Errors
: `E_BAD_PARAMS`

#### `epwa.dialog.open`

Open panel; the chosen files or folders become handles.

Parameters
: `title`?: string, `message`?: string, `button`?: string, `multiple`?: boolean = `false`, `directories`?: boolean = `false`, `types`?: string[]

Result
: { items?: [Handle](#handle)[], cancelled?: boolean }

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.dialog.save`

Save panel; the file may not exist yet.

Parameters
: `title`?: string, `message`?: string, `button`?: string, `suggestedName`?: string, `types`?: string[]

Result
: { item?: [Handle](#handle), cancelled?: boolean }

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

### `fs.*`

Files and folders the user chose (dialogs, drops, launch files) and the app's own folder; addressed by handle or by absolute path inside a grant. The `files` permission is required for user files only: the app's own folder (appData and paths inside it) works without it, decided per call.

Needs `files` in the manifest.

#### `epwa.fs.appData`

Handle of the app's private folder. Needs no `files` permission and no prompt.

Result
: [Handle](#handle)

Permission
: `files`

#### `epwa.fs.handles`

Handles issued earlier; they survive restarts.

Result
: { items: [Handle](#handle)[] }

Permission
: `files`

#### `epwa.fs.forget`

Drop a stored handle.

Parameters
: `handle`: handle

Result
: {}

Permission
: `files`

Errors
: `E_BAD_PARAMS`

#### `epwa.fs.exists`

Does the path exist inside the handle.

Parameters
: `handle`?: handle, `path`?: string

Result
: { exists: boolean }

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.fs.stat`

Name, kind, size and dates.

Parameters
: `handle`?: handle, `path`?: string

Result
: [StatEntry](#statentry)

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.list`

Directory contents sorted by name, in pages (default and maximum page: 10 000 entries).

Parameters
: `handle`?: handle, `path`?: string, `hidden`?: boolean = `false`, `offset`?: integer = `0`, `limit`?: integer = `10000`

Result
: { items: [DirEntry](#direntry)[], truncated: boolean, next: integer }

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.read`

Read a file or a slice of it; up to 64 MB per call.

Parameters
: `handle`?: handle, `path`?: string, `as`?: `utf8` \| `base64` = `"base64"`, `offset`?: integer = `0`, `length`?: integer

Result
: { data: string, encoding: `utf8` \| `base64`, size: integer }

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.write`

Write a file atomically (or append); missing folders are created.

Parameters
: `handle`?: handle, `path`?: string, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"utf8"`, `append`?: boolean = `false`, `durable`?: boolean = `false`

Result
: { size: integer, durable: boolean }

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.mkdir`

Create a directory with its intermediates.

Parameters
: `handle`?: handle, `path`: string

Result
: {}

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.fs.remove`

Move to the Trash (or delete for good with trash: false).

Parameters
: `handle`?: handle, `path`?: string, `trash`?: boolean = `true`

Result
: {}

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.move`

Move inside the grant (by handle, or by absolute paths) or into another handle.

Parameters
: `handle`?: handle, `from`: string, `to`: string, `toHandle`?: handle, `overwrite`?: boolean = `false`

Result
: {}

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.copy`

Copy inside the grant (by handle, or by absolute paths) or into another handle.

Parameters
: `handle`?: handle, `from`: string, `to`: string, `toHandle`?: handle, `overwrite`?: boolean = `false`

Result
: {}

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.reveal`

Show the item in the file manager.

Parameters
: `handle`?: handle, `path`?: string

Result
: {}

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.fs.open`

Open a granted file in its default app. Executable, script and installer types are refused with E_DENIED.

Parameters
: `handle`?: handle, `path`?: string

Result
: {}

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.watch`

Watch a folder or file; changes arrive as fs-change. No subfolders.

Parameters
: `handle`?: handle, `path`?: string

Result
: { watch: string }

Permission
: `files`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.fs.unwatch`

Stop watching.

Parameters
: `watch`: string

Result
: {}

Permission
: `files`

Errors
: `E_BAD_PARAMS`

### `launch.*`

Files the app was opened with (file_handlers); no "files" permission needed.

No manifest permission needed.

#### `launch.read`

Read a launch file by its handle; up to 64 MB.

Used by a shim, not called directly.

Parameters
: `handle`: handle, `as`?: `utf8` \| `base64` = `"base64"`, `offset`?: integer = `0`, `length`?: integer

Result
: { data: string, encoding: `utf8` \| `base64`, size: integer }

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

### `net.*`

HTTP without CORS, TCP/TLS/UDP sockets, Bonjour discovery, incoming connections, network status.

Needs `network` in the manifest.

#### `epwa.net.status`

Network status; no permission required.

Result
: [NetStatus](#netstatus)

#### `epwa.net.watchStatus`

Subscribe to network-change and return the current status.

Result
: [NetStatus](#netstatus)

#### `epwa.net.fetch`

HTTP request without CORS; its own in-memory cookies; up to 64 MB.

Parameters
: `url`: string, `method`?: string = `"GET"`, `headers`?: map&lt;string, string&gt;, `body`?: bytes, `bodyEncoding`?: `utf8` \| `base64` = `"utf8"`, `redirect`?: `follow` \| `manual` = `"follow"`, `timeout`?: number = `60`, `as`?: `utf8` \| `base64` = `"utf8"`

Result
: { status: integer, url: string, headers: map&lt;string, string&gt;, data: string, encoding: `utf8` \| `base64` }

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.net.connect`

Open a TCP/TLS/UDP socket; up to 1024 at a time.

Parameters
: `host`: string, `port`: integer, `protocol`?: `tcp` \| `udp` = `"tcp"`, `tls`?: boolean = `false`, `timeout`?: number = `15`

Result
: { socket: string }

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.net.send`

Send bytes or text into an open socket.

Parameters
: `socket`: string, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"utf8"`

Result
: { sent: integer }

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.net.startTLS`

Switch an open TCP socket to TLS in place (STARTTLS).

Parameters
: `socket`: string, `timeout`?: number = `15`

Result
: {}

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.net.close`

Close a socket; socket-close follows.

Parameters
: `socket`: string

Result
: {}

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.net.browse`

Browse the local network for a Bonjour service type declared in the manifest.

Parameters
: `type`: string, `domain`?: string

Result
: { browse: string }

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.net.resolve`

Resolve a found service to an address, port and TXT record.

Parameters
: `browse`: string, `name`: string, `timeout`?: number = `10`

Result
: { host: string, port: integer, addresses: string[], txt: map&lt;string, string&gt; }

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.net.stopBrowse`

Stop a browse; no more net-service-found events.

Parameters
: `browse`: string

Result
: {}

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.net.listen`

Accept incoming connections; loopback by default, "lan" asks the user separately; UDP can join a multicast group (SSDP).

Parameters
: `port`?: integer = `0`, `protocol`?: `tcp` \| `udp` = `"tcp"`, `interface`?: `loopback` \| `lan` = `"loopback"`, `advertise`?: { name: string, type: string, txt?: map&lt;string, string&gt; }, `multicast`?: string, `timeout`?: number = `10`

Result
: { listener: string, port: integer }

Permission
: `network`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.net.sendTo`

Send a datagram back to a peer the UDP listener already heard from, or to the multicast group it joined.

Parameters
: `listener`: string, `host`: string, `port`: integer, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"utf8"`

Result
: { sent: integer }

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.net.stopListen`

Stop a listener; accepted TCP sockets stay open.

Parameters
: `listener`: string

Result
: {}

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.net.sendFile`

Stream a file, or a byte range of it, into an open TCP socket natively — the bytes never cross the bridge (HTTP bodies, Range responses).

Parameters
: `socket`: string, `handle`?: handle, `path`?: string, `offset`?: integer = `0`, `length`?: integer

Result
: { sent: integer }

Permission
: `network`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

### `serial.*`

Serial ports (USB adapters, Arduino); the user picks the port, or the manifest declares it.

Needs `serial` in the manifest.

#### `epwa.serial.getPorts`

Ports chosen earlier and connected now.

Result
: { ports: [SerialPort](#serialport)[] }

Permission
: `serial`

Errors
: `E_DENIED`

#### `epwa.serial.requestPort`

Ask the user to pick a port.

Parameters
: `filters`?: [UsbFilter](#usbfilter)[]

Result
: [SerialPort](#serialport)

Permission
: `serial`

Errors
: `E_DENIED`, `E_UNAVAILABLE`, `E_CANCELLED`

#### `epwa.serial.forget`

Forget the port choice and close it.

Parameters
: `port`: string

Result
: {}

Permission
: `serial`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.serial.open`

Open the port exclusively; then serial-data / serial-close.

Parameters
: `port`: string, `baudRate`?: integer = `9600`, `dataBits`?: integer = `8`, `stopBits`?: integer = `1`, `parity`?: `none` \| `even` \| `odd` = `"none"`, `flowControl`?: `none` \| `hardware` \| `software` = `"none"`

Result
: {}

Permission
: `serial`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.serial.write`

Write bytes or text to the port.

Parameters
: `port`: string, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"utf8"`

Result
: { written: integer }

Permission
: `serial`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.serial.setSignals`

Set DTR / RTS / break (an Arduino reset, for example).

Parameters
: `port`: string, `dtr`?: boolean, `rts`?: boolean, `brk`?: boolean

Result
: {}

Permission
: `serial`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.serial.close`

Close the port.

Parameters
: `port`: string

Result
: {}

Permission
: `serial`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

### `usb.*`

USB devices without a system driver (like WebUSB); the user picks, or the manifest declares them.

Needs `usb` in the manifest.

#### `epwa.usb.getDevices`

Devices chosen earlier and connected now.

Result
: { devices: [UsbDevice](#usbdevice)[] }

Permission
: `usb`

Errors
: `E_DENIED`

#### `epwa.usb.requestDevice`

Ask the user to pick a device.

Parameters
: `filters`?: [UsbFilter](#usbfilter)[]

Result
: [UsbDevice](#usbdevice)

Permission
: `usb`

Errors
: `E_DENIED`, `E_UNAVAILABLE`, `E_CANCELLED`

#### `epwa.usb.forget`

Forget the device choice.

Parameters
: `device`: string

Result
: {}

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.open`

Open the device.

Parameters
: `device`: string

Result
: {}

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.close`

Close the device.

Parameters
: `device`: string

Result
: {}

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.selectConfiguration`

Select a USB configuration.

Parameters
: `device`: string, `value`: integer

Result
: {}

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.claimInterface`

Claim an interface.

Parameters
: `device`: string, `interface`: integer

Result
: {}

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.releaseInterface`

Release an interface.

Parameters
: `device`: string, `interface`: integer

Result
: {}

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.controlTransferIn`

Control transfer, device → page.

Parameters
: `device`: string, `requestType`?: `standard` \| `class` \| `vendor` = `"vendor"`, `recipient`?: `device` \| `interface` \| `endpoint` \| `other` = `"device"`, `request`: integer, `value`?: integer = `0`, `index`?: integer = `0`, `length`: integer, `timeout`?: number = `5`

Result
: [Binary](#binary)

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.controlTransferOut`

Control transfer, page → device.

Parameters
: `device`: string, `requestType`?: `standard` \| `class` \| `vendor` = `"vendor"`, `recipient`?: `device` \| `interface` \| `endpoint` \| `other` = `"device"`, `request`: integer, `value`?: integer = `0`, `index`?: integer = `0`, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"base64"`, `timeout`?: number = `5`

Result
: { written: integer }

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.transferIn`

Bulk/interrupt transfer, device → page (endpoint 1…15).

Parameters
: `device`: string, `endpoint`: integer, `length`: integer, `timeout`?: number = `5`

Result
: [Binary](#binary)

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.usb.transferOut`

Bulk/interrupt transfer, page → device.

Parameters
: `device`: string, `endpoint`: integer, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"base64"`, `timeout`?: number = `5`

Result
: { written: integer }

Permission
: `usb`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

### `hid.*`

HID devices you choose or the manifest declares (like WebHID); security keys are never offered, keyboards and pointing devices only with the hid-input permission.

Needs `hid` in the manifest.

#### `epwa.hid.getDevices`

Devices chosen earlier and connected now.

Result
: { devices: [HidDevice](#hiddevice)[] }

Permission
: `hid`

Errors
: `E_DENIED`

#### `epwa.hid.requestDevice`

Ask the user to pick a device.

Parameters
: `filters`?: [HidFilter](#hidfilter)[]

Result
: [HidDevice](#hiddevice)

Permission
: `hid`

Errors
: `E_DENIED`, `E_UNAVAILABLE`, `E_CANCELLED`

#### `epwa.hid.forget`

Forget the device choice.

Parameters
: `device`: string

Result
: {}

Permission
: `hid`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.hid.open`

Open the device.

Parameters
: `device`: string

Result
: {}

Permission
: `hid`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.hid.close`

Close the device.

Parameters
: `device`: string

Result
: {}

Permission
: `hid`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.hid.sendReport`

Send an output report.

Parameters
: `device`: string, `reportId`?: integer = `0`, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"base64"`

Result
: { written: integer }

Permission
: `hid`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.hid.sendFeatureReport`

Send a feature report.

Parameters
: `device`: string, `reportId`?: integer = `0`, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"base64"`

Result
: { written: integer }

Permission
: `hid`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.hid.receiveFeatureReport`

Read a feature report.

Parameters
: `device`: string, `reportId`?: integer = `0`

Result
: [Binary](#binary)

Permission
: `hid`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

### `bluetooth.*`

Bluetooth LE, like Web Bluetooth: the user picks the device (or the manifest declares it); every GATT service of it is then reachable.

Needs `bluetooth` in the manifest.

#### `epwa.bluetooth.getAvailability`

Is Bluetooth LE available and in what state.

Result
: { available: boolean, state: `poweredOn` \| `poweredOff` \| `unauthorized` \| `unsupported` \| `resetting` \| `unknown` }

Permission
: `bluetooth`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.bluetooth.requestDevice`

Scan and let the user pick a device.

Parameters
: `filters`?: [BluetoothFilter](#bluetoothfilter)[], `optionalServices`?: string[]

Result
: [BluetoothDevice](#bluetoothdevice)

Permission
: `bluetooth`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`, `E_CANCELLED`

#### `epwa.bluetooth.getDevices`

Devices chosen earlier.

Result
: { devices: [BluetoothDevice](#bluetoothdevice)[] }

Permission
: `bluetooth`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.bluetooth.forget`

Forget the device and disconnect.

Parameters
: `device`: string

Result
: {}

Permission
: `bluetooth`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.bluetooth.connect`

Connect and discover the allowed services.

Parameters
: `device`: string, `timeout`?: number = `15`

Result
: { services: [BluetoothService](#bluetoothservice)[] }

Permission
: `bluetooth`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.bluetooth.disconnect`

Disconnect from the device.

Parameters
: `device`: string

Result
: {}

Permission
: `bluetooth`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.bluetooth.read`

Read a characteristic value.

Parameters
: `device`: string, `service`: string, `characteristic`: string, `timeout`?: number = `10`

Result
: [Binary](#binary)

Permission
: `bluetooth`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.bluetooth.write`

Write a characteristic value.

Parameters
: `device`: string, `service`: string, `characteristic`: string, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"base64"`, `withResponse`?: boolean = `true`, `timeout`?: number = `10`

Result
: { written: integer }

Permission
: `bluetooth`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.bluetooth.startNotifications`

Subscribe to characteristic values (bluetooth-value).

Parameters
: `device`: string, `service`: string, `characteristic`: string, `timeout`?: number = `10`

Result
: {}

Permission
: `bluetooth`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.bluetooth.stopNotifications`

Unsubscribe from characteristic values.

Parameters
: `device`: string, `service`: string, `characteristic`: string, `timeout`?: number = `10`

Result
: {}

Permission
: `bluetooth`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

### `midi.*`

MIDI devices through CoreMIDI; the base of the Web MIDI shim.

Needs `midi` in the manifest.

#### `epwa.midi.access`

Port lists and the clock origin; sysex: true enables SysEx (covered by the midi permission, no extra question).

Parameters
: `sysex`?: boolean = `false`

Result
: { inputs: [MidiPort](#midiport)[], outputs: [MidiPort](#midiport)[], sysex: boolean, now: number }

Permission
: `midi`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.midi.open`

Open a MIDI input; messages arrive as midi-message. Up to 32 at a time.

Parameters
: `port`: string

Result
: {}

Permission
: `midi`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.midi.close`

Close a MIDI input.

Parameters
: `port`: string

Result
: {}

Permission
: `midi`

Errors
: `E_BAD_PARAMS`, `E_DENIED`

#### `epwa.midi.send`

Send messages to an output; up to 64 KB, SysEx only after midi.access({sysex: true}).

Parameters
: `port`: string, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"base64"`, `timestamp`?: number

Result
: { sent: integer }

Permission
: `midi`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

### `printer.*`

Raw printing to system queues (labels in TSPL/ZPL/EPL, receipts in ESC/POS) without a dialog or a driver.

Needs `printers` in the manifest.

#### `epwa.printer.list`

System print queues.

Result
: { printers: [PrinterInfo](#printerinfo)[] }

Permission
: `printers`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.printer.raw`

Send bytes to a queue as a RAW job (up to 16 MB); resolves when the spooler has accepted it.

Parameters
: `printer`: string, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"utf8"`, `jobName`?: string

Result
: { job: string }

Permission
: `printers`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

### `sign.*`

Electronic signature behind one API: qualified GOST signature on a Rutoken or a CryptoPro container on disk without CryptoPro CSP or browser plug-ins (jex), and X.509 RSA/ECDSA keys from the system store and smart cards (EU eIDAS cards, corporate PIV, YubiKey). Where CryptoPro CSP (a certified cryptographic tool) is installed, GOST certificates of its personal store are signed by CSP itself and take precedence over jex: that is the legally significant path (provider: "cryptopro"). Every signature goes through a host dialog; jex GOST asks for the PIN in it, X.509 and CryptoPro CSP leave the PIN to their own prompt. The PIN never reaches the page.

Needs `signature` in the manifest.

#### `epwa.sign.certificates`

Signing certificates: GOST ones on the connected tokens and in the container folders, GOST ones of the CryptoPro CSP personal store (provider: "cryptopro"; a certificate whose key is in both CSP and a jex container is listed once, as cryptopro), and X.509 ones with a private key in the system store (only those usable for signing: RSA 2048+/ECDSA P-256/P-384, not a CA, key usage allows digitalSignature or nonRepudiation; expired ones are listed with valid: false). No PIN; if a token hides its GOST certificates behind the PIN, needsPin is true and unlock: true makes the host ask for it.

Parameters
: `unlock`?: boolean = `false`

Result
: { certificates: [SignCertificate](#signcertificate)[], needsPin: boolean, pcsc: boolean, readers: [SignReader](#signreader)[] }

Permission
: `signature`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.sign.sign`

Sign data (up to 64 MB) as CAdES-BES or CAdES-T: CMS SignedData with signingCertificateV2. Before each signature the host shows who asks, the certificate owner, the size, SHA-256, name and first lines of the data. GOST: the dialog has a PIN field, a wrong PIN repeats it with the attempts left. CryptoPro CSP (provider "cryptopro"): the dialog only confirms and CSP asks for the PIN in its own window; CAdES-BES, attached or detached (CAdES-T is not supported on this path yet, E_UNSUPPORTED). X.509: the dialog only confirms; RSA PKCS#1 v1.5 SHA-256 or ECDSA (SHA-256/384) by the system key, which asks for a smart card PIN itself.

Parameters
: `certificate`: string, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"utf8"`, `detached`?: boolean = `false`, `level`?: `bes` \| `t` = `"bes"`, `tsa`?: string, `name`?: string

Result
: { signature: string }

Permission
: `signature`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_CANCELLED`, `E_DENIED`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.sign.verify`

Verify a CMS signature, GOST or X.509 (RSA, RSASSA-PSS, ECDSA P-256/P-384): cryptography and CAdES attributes, chain and revocation when online — GOST via jex (AIA, OCSP), X.509 via the system trust (its roots, its OCSP/CRL). A signature that fails is a report with valid: false, not an error. No PIN, no dialog.

Parameters
: `signature`: string, `data`?: bytes, `encoding`?: `utf8` \| `base64` = `"utf8"`, `online`?: boolean = `true`

Result
: [SignVerifyReport](#signverifyreport)

Permission
: `signature`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.sign.inspect`

Parse a CMS signature (GOST or X.509) without verifying it: profile, signer, certificates, embedded data.

Parameters
: `signature`: string

Result
: [SignInspection](#signinspection)

Permission
: `signature`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.sign.addContainer`

Add a CryptoPro key container from disk (a folder with header.key, masks.key, primary.key and the other *.key files, e.g. ivanov.000) to Pier's per-user container store, so sign.certificates lists it and sign.sign signs with it. Without a handle the host shows its own folder dialog. The folder is copied, never moved; the same key added twice is not copied again; a name taken by another key gets a suffix (ivanov.000-2) and the existing container is never overwritten. The certificate is read from header.key without the password; a container without a certificate is refused. The store is shared by the user's apps, but only apps with the signature permission and consent see it.

Parameters
: `handle`?: handle, `path`?: string

Result
: { certificates: [SignCertificate](#signcertificate)[] }

Permission
: `signature`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_CANCELLED`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.sign.removeContainer`

Delete a container that sign.addContainer put into Pier's store (certificates with removable: true). The host asks the user to confirm in its own dialog, naming the app and the certificate owner. Tokens, the CryptoPro CSP store and its folder, PIER_SIGN_CONTAINERS folders are never touched: such a certificate is E_DENIED before any dialog. The folder the container was added from is not touched either.

Parameters
: `certificate`: string

Result
: { removed: boolean }

Permission
: `signature`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

### `power.*`

Keep the system (or display) awake; power source, battery, user idle time and system events.

No manifest permission needed.

#### `epwa.power.preventSleep`

Take a sleep assertion; hold the token while the work lasts.

Parameters
: `display`?: boolean = `false`, `reason`?: string

Result
: { token: string }

Errors
: `E_UNAVAILABLE`

#### `epwa.power.allowSleep`

Release the assertion.

Parameters
: `token`: string

Result
: {}

Errors
: `E_BAD_PARAMS`

#### `epwa.power.status`

Power source and battery level.

Result
: { source: `ac` \| `battery`, battery?: { level: number, charging: boolean } }

#### `epwa.power.idleTime`

Seconds since the last user input, with sub-second precision (a fractional number).

Result
: { seconds: number }

#### `epwa.power.watchSystem`

Subscribe to sleep, wake, display and screen-lock events.

Result
: {}

#### `epwa.power.unwatchSystem`

Unsubscribe from the system events.

Result
: {}

### `location.*`

CoreLocation fixes in the W3C shape.

Needs `location` in the manifest.

#### `epwa.location.getCurrentPosition`

One position fix.

Parameters
: `accuracy`?: `fine` \| `coarse` = `"fine"`, `timeout`?: number = `15`, `maximumAge`?: number = `0`

Result
: [Position](#position)

Permission
: `location`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.location.watchPosition`

Subscribe to location-update / location-error; up to 16 watches.

Parameters
: `accuracy`?: `fine` \| `coarse` = `"fine"`, `timeout`?: number = `15`, `maximumAge`?: number = `0`

Result
: { token: string }

Permission
: `location`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.location.clearWatch`

Cancel a watch.

Parameters
: `token`: string

Result
: {}

Permission
: `location`, plus a question to the person

Errors
: `E_BAD_PARAMS`, `E_DENIED`

### `notifications.*`

System notifications with buttons, a reply field, attachments and scheduling.

Needs `notifications` in the manifest.

#### `epwa.notifications.getPermission`

System notification authorization state.

Result
: { state: `granted` \| `denied` \| `prompt` }

Permission
: `notifications`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.notifications.requestPermission`

Ask the system for notification authorization.

Result
: { state: `granted` \| `denied` \| `prompt` }

Permission
: `notifications`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.notifications.show`

Show (or schedule) a notification; the same id replaces the previous one.

Parameters
: `title`: string, `body`?: string, `subtitle`?: string, `sound`?: boolean = `true`, `id`?: string, `actions`?: [NotificationAction](#notificationaction)[], `replyButton`?: { title?: string }, `reply`?: boolean = `false`, `attachments`?: [NotificationAttachment](#notificationattachment)[], `schedule`?: [NotificationSchedule](#notificationschedule)

Result
: { id: string }

Permission
: `notifications`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.notifications.clear`

Remove a notification by id, or all of them.

Parameters
: `id`?: string

Result
: {}

Permission
: `notifications`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

### `secrets.*`

Strings in the app's own Keychain service.

No manifest permission needed.

#### `epwa.secrets.set`

Store a value (up to 64 KB).

Parameters
: `key`: string, `value`: string, `protected`?: boolean \| `securityKey` = `false`

Result
: {}

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.secrets.get`

Read a value; null when there is none.

Parameters
: `key`: string, `reason`?: string

Result
: { value: string \| null }

Errors
: `E_BAD_PARAMS`, `E_CANCELLED`, `E_DENIED`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.secrets.delete`

Remove a value.

Parameters
: `key`: string

Result
: {}

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.secrets.keys`

All stored keys, sorted.

Result
: { keys: string[], protected: string[], securityKey: string[] }

Errors
: `E_DENIED`, `E_UNAVAILABLE`

### `auth.*`

Owner check: the system (Touch ID or the account password, Windows Hello) or a registered FIDO2 security key (YubiKey, SoloKey, Nitrokey, Titan) - no manifest permission.

No manifest permission needed.

#### `epwa.auth.available`

Whether confirm() can ask, and the state of security keys for this app.

Result
: { biometry: `touchID` \| `none`, canAuthenticate: boolean, securityKey: { supported: boolean, enrolled: boolean } }

#### `epwa.auth.confirm`

Confirm it is the owner; the host or the system shows reason. Security keys: a fresh random challenge, the signature is verified on the host with the registered public key.

Parameters
: `reason`?: string, `method`?: `any` \| `system` \| `securityKey` = `"any"`

Result
: { ok: boolean }

Errors
: `E_BAD_PARAMS`, `E_CANCELLED`, `E_DENIED`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.auth.enrollSecurityKey`

Register a FIDO2 security key for this app through a host dialog (touch twice, the key PIN if set - entered in the host dialog, never seen by the page). A second (backup) key needs a touch of an already registered one so that it can read protected secrets too.

Parameters
: `name`?: string

Result
: { id: string, name: string, created: integer, protectsSecrets: boolean }

Errors
: `E_BAD_PARAMS`, `E_CANCELLED`, `E_DENIED`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.auth.securityKeys`

Security keys registered for this app (no credential ids or keys).

Result
: { keys: { id: string, name: string, created: integer, protectsSecrets: boolean }[] }

Errors
: `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.auth.removeSecurityKey`

Remove a registered key after a host confirmation. Removing the last key that protects secrets deletes the secrets stored with protected: 'securityKey' (nothing can decrypt them any more); the dialog says so.

Parameters
: `id`: string

Result
: { removed: boolean }

Errors
: `E_BAD_PARAMS`, `E_CANCELLED`, `E_DENIED`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

### `keys.*`

Non-exportable P-256 keys bound to the device (Secure Enclave / TPM where available): sign, ECDH.

Needs `keys` in the manifest.

#### `epwa.keys.create`

Create a non-exportable P-256 key bound to this device. The public key comes back as SPKI DER (base64); the private part cannot be read by anyone. A taken name is E_BAD_PARAMS (delete the key first); hardware: "required" without secure hardware is E_UNAVAILABLE; userPresence is E_UNSUPPORTED only where the host has no confirmation factor at all (no system check and no FIDO2 security-key support), and E_UNAVAILABLE when security keys are supported but none is enrolled (Linux: auth.enrollSecurityKey first).

Parameters
: `name`: string, `algorithm`: `ecdsa-p256` \| `ecdh-p256`, `hardware`?: `required` \| `preferred` = `"preferred"`, `userPresence`?: boolean = `false`

Result
: { name: string, algorithm: `ecdsa-p256` \| `ecdh-p256`, publicKey: string, hardware: boolean, userPresence: boolean, created: number }

Permission
: `keys`

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`, `E_UNSUPPORTED`

#### `epwa.keys.list`

The app's keys, by name. Never includes anything secret.

Result
: { keys: { name: string, algorithm: `ecdsa-p256` \| `ecdh-p256`, hardware: boolean, userPresence: boolean, created: number }[] }

Permission
: `keys`

Errors
: `E_UNAVAILABLE`, `E_DENIED`

#### `epwa.keys.publicKey`

The public key of a key, SPKI DER in base64 (importable with WebCrypto importKey("spki", …)). Unknown name is E_BAD_PARAMS.

Parameters
: `name`: string

Result
: { publicKey: string }

Permission
: `keys`

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`

#### `epwa.keys.sign`

ECDSA-SHA256 signature over data (up to 64 MB) with an ecdsa-p256 key. By default r‖s (64 bytes), which WebCrypto subtle.verify({ name: "ECDSA", hash: "SHA-256" }) accepts as is; format: "der" gives ASN.1 DER for OpenSSL and servers. A key made with userPresence asks the owner first.

Parameters
: `name`: string, `data`: bytes, `encoding`?: `utf8` \| `base64` = `"utf8"`, `format`?: `p1363` \| `der` = `"p1363"`, `reason`?: string

Result
: { signature: string }

Permission
: `keys`

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`, `E_DENIED`, `E_CANCELLED`, `E_UNSUPPORTED`

#### `epwa.keys.deriveBits`

Raw ECDH shared secret (32 bytes) of an ecdh-p256 key and the peer's public key. There is no KDF: run HKDF over the result in WebCrypto. A key made with userPresence asks the owner first.

Parameters
: `name`: string, `peerPublicKey`: string, `reason`?: string

Result
: { secret: string }

Permission
: `keys`

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`, `E_DENIED`, `E_CANCELLED`, `E_UNSUPPORTED`

#### `epwa.keys.delete`

Delete a key for good: without it nothing signed with the public key can be repeated. An unknown name is not an error.

Parameters
: `name`: string

Result
: {}

Permission
: `keys`

Errors
: `E_BAD_PARAMS`, `E_UNAVAILABLE`, `E_DENIED`

### `clipboard.*`

System pasteboard: multiple representations, reading, file handles.

No manifest permission needed.

#### `epwa.clipboard.write`

Replace the clipboard with several representations of the same content.

Parameters
: `items`: [ClipboardItem](#clipboarditem)[]

Result
: { count: integer }

Errors
: `E_BAD_PARAMS`

#### `epwa.clipboard.read`

Read the clipboard; empty and concealed: true when it holds a password manager's hidden content.

Parameters
: `types`?: string[]

Result
: { items: [ClipboardItem](#clipboarditem)[], concealed: boolean }

Permission
: `clipboard-read`

Errors
: `E_DENIED`

#### `epwa.clipboard.types`

Which representations are available, without reading content.

Result
: { types: string[], concealed: boolean }

Permission
: `clipboard-read`

Errors
: `E_DENIED`

#### `epwa.clipboard.clear`

Empty the clipboard.

Result
: {}

### `app.*`

Dock badge, attention, external links, sharing, launch at login, storage reset.

No manifest permission needed.

#### `epwa.app.setBadge`

Dock badge text; empty removes it.

Parameters
: `text`?: string

Result
: { text: string }

#### `epwa.app.requestAttention`

Bounce the Dock icon.

Parameters
: `critical`?: boolean = `false`

Result
: {}

#### `epwa.app.openExternal`

Open a link in the system: http(s), mailto:, tel:, facetime:, sms:.

Parameters
: `url`: string

Result
: { opened: boolean }

Errors
: `E_BAD_PARAMS`

#### `epwa.app.share`

System share sheet at a point of the window.

Parameters
: `text`?: string, `url`?: string, `files`?: handle[], `x`?: number, `y`?: number

Result
: { items: integer }

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.app.clearData`

Clear the app's whole website storage (all origins).

Parameters
: `types`?: `cookies` \| `diskCache` \| `localStorage` \| `sessionStorage` \| `indexedDB` \| `serviceWorkers` \| `cacheStorage`[]

Result
: { cleared: integer }

Errors
: `E_BAD_PARAMS`

#### `epwa.app.getLaunchAtLogin`

Launch at login state.

Result
: [LaunchAtLogin](#launchatlogin)

Errors
: `E_UNAVAILABLE`

#### `epwa.app.setLaunchAtLogin`

Turn launch at login on or off.

Parameters
: `enabled`?: boolean = `false`

Result
: [LaunchAtLogin](#launchatlogin)

Errors
: `E_UNAVAILABLE`

#### `epwa.app.getBackgroundDelivery`

Whether notifications are delivered while the app is closed (quit to background + login agent).

Result
: [BackgroundDelivery](#backgrounddelivery)

#### `epwa.app.setBackgroundDelivery`

Turn background delivery on or off. On: Cmd+Q hides the app (menu bar icon to open or quit for real) and a per-app LaunchAgent starts it hidden at login and after a crash. Needs the notifications permission and the user's consent; costs battery and memory.

Parameters
: `enabled`?: boolean = `false`

Result
: [BackgroundDelivery](#backgrounddelivery)

Errors
: `E_UNAVAILABLE`, `E_DENIED`

#### `epwa.app.process`

State of the program shipped with the app, with its loopback address and token (only the app's own main frame gets them).

Result
: [ProcessInfo](#processinfo)

Permission
: `process`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.app.restartProcess`

Restart the shipped program now (the crash counter starts over). Resolves with the state after the restart request.

Result
: [ProcessInfo](#processinfo)

Permission
: `process`

Errors
: `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.app.setKiosk`

Turn kiosk mode on or off. On: full screen, the window cannot be closed or left by the usual means (Cmd+Q, Alt+F4, close button, close()); leaving needs the administrator PIN, which Pier asks for in its own dialog. The page passes only the PBKDF2-HMAC-SHA256 hash of the PIN, never the PIN. While the kiosk is on, turning it off or changing the hash needs the current PIN too.

Parameters
: `enabled`?: boolean = `true`, `pinHash`?: string, `salt`?: string, `iterations`?: integer = `100000`

Result
: [KioskState](#kioskstate)

Permission
: `kiosk`

Errors
: `E_BAD_PARAMS`, `E_DENIED`, `E_UNAVAILABLE`

#### `epwa.app.getKiosk`

Whether kiosk mode is on.

Result
: [KioskState](#kioskstate)

#### `epwa.app.holdUpdates`

Tell Pier not to apply app updates right now (hold: true) or that it may (hold: false). A ready update waits and is applied once when the hold is released; the page's state is kept until then. The hold ends by itself when the page goes away. An app that uses this also gets quiet updates applied as soon as they are ready and nothing is held.

Parameters
: `hold`?: boolean = `true`

Result
: [UpdateHoldState](#updateholdstate)

Errors
: `E_UNAVAILABLE`

## Events

`epwa.on(event, handler)` returns an unsubscribe function.

| Event | What it means | Payload |
| --- | --- | --- |
| `ready` | The bridge answered the bootstrap handshake. | { apiVersion: string } |
| `titlebarareachange` | The titlebar area changed (resize). | [Rect](#rect) |
| `themechange` | The system appearance changed. | { scheme: `dark` \| `light` } |
| `maximize` | The window was zoomed. | { manual?: boolean } |
| `unmaximize` | The window left the zoomed frame. | { manual?: boolean } |
| `fullscreenenter` | The window entered full screen. | {} |
| `fullscreenexit` | The window left full screen. | {} |
| `focus` | The window became key. | {} |
| `blur` | The window lost key status. | {} |
| `close-request` | Close was intercepted by the close guard. Turned on by `setCloseGuard`. | { reason: `close` \| `quit` } |
| `hide` | The window was hidden by closing it in background mode. Turned on by `setBackgroundMode`. | {} |
| `show` | The window came back. | {} |
| `menu` | A page menu, Dock menu or status item entry was chosen. Turned on by `setMenu`. | { id: string, source: `menu` \| `dock` \| `status` } |
| `settings` | The Settings… item (or ⌘,) was chosen. Turned on by `setSettingsHandling`. | {} |
| `shortcut` | A global hotkey fired. Turned on by `setGlobalShortcuts`. | { id: string } |
| `notification-click` | The user clicked a notification. Turned on by `notifications.show`. | { id: string } |
| `notification-action` | An action button was pressed. Turned on by `notifications.show`. | { id: string, actionId: string } |
| `notification-reply` | The user typed a quick reply. Turned on by `notifications.show`. | { id: string, text: string } |
| `download` | A WebKit download changed state. | { name: string, state: `started` \| `finished` \| `failed`, error?: string } |
| `popup-blocked` | window.open was blocked: a popup from a nested popup, or one requested by a foreign-origin frame. Popups are not limited by user gesture or by count. | { url: string, reason: `nested-popup` \| `foreign-frame` } |
| `launch-files` | The app was opened with files (feeds the launchQueue shim). | { files: [Handle](#handle)[], batch?: string } |
| `files-dropped` | Files or folders were dropped on the window (handles for epwa.fs). | { files: [Handle](#handle)[], x: number, y: number } |
| `drag-end` | A drag session started from the window ended. | { operation: `none` \| `copy` \| `move` \| `link` } |
| `fs-change` | A watched file or folder changed. Turned on by `fs.watch`. | { watch: string, event: `write` \| `delete` \| `rename` \| `attrib` } |
| `network-change` | The network path changed. Turned on by `net.watchStatus`. | [NetStatus](#netstatus) |
| `socket-data` | Bytes arrived on a socket. Turned on by `net.connect`. | { socket: string, data: bytes } |
| `socket-close` | A socket closed. Turned on by `net.connect`. | { socket: string, error?: string } |
| `net-service-found` | A Bonjour service appeared on the local network. Turned on by `net.browse`. | { browse: string, service: [NetService](#netservice) } |
| `net-service-lost` | A Bonjour service disappeared. Turned on by `net.browse`. | { browse: string, service: [NetService](#netservice) } |
| `net-connection` | A listener accepted an incoming connection. Turned on by `net.listen`. | { listener: string, socket: string, remote: { host: string, port: integer } } |
| `net-datagram` | A datagram arrived at a UDP listener (for a multicast listener: sent to its group or to the listener itself). Turned on by `net.listen`. | { listener: string, data: bytes, remote: { host: string, port: integer } } |
| `serial-data` | Bytes arrived from a serial port. Turned on by `serial.open`. | { port: string, data: bytes } |
| `serial-close` | The port closed, including when the adapter was unplugged. Turned on by `serial.open`. | { port: string, error?: string } |
| `usb-connect` | A chosen USB device was plugged in. Turned on by `usb.getDevices`. | { device: [UsbDevice](#usbdevice) } |
| `usb-disconnect` | A chosen USB device was unplugged. Turned on by `usb.getDevices`. | { device: [UsbDevice](#usbdevice) } |
| `hid-inputreport` | An input report arrived from an open HID device. Turned on by `hid.open`. | { device: string, reportId: integer, data: bytes } |
| `hid-connect` | A chosen HID device was plugged in. Turned on by `hid.getDevices`. | { device: [HidDevice](#hiddevice) } |
| `hid-disconnect` | A chosen HID device was unplugged. Turned on by `hid.getDevices`. | { device: [HidDevice](#hiddevice) } |
| `bluetooth-value` | A subscribed characteristic sent a value. Turned on by `bluetooth.startNotifications`. | { device: string, service: string, characteristic: string, data: bytes } |
| `bluetooth-disconnect` | The device disconnected. Turned on by `bluetooth.connect`. | { device: string, error?: string } |
| `midi-message` | A message arrived from an open MIDI input. Turned on by `midi.open`. | { port: string, data: bytes, timestamp: number } |
| `midi-statechange` | A MIDI port appeared or disappeared. Turned on by `midi.access`. | { port: [MidiPortState](#midiportstate) } |
| `location-update` | A new position fix for a watch. Turned on by `location.watchPosition`. | { token: string, coords: [Coords](#coords), timestamp: number } |
| `location-error` | A watch failed. Turned on by `location.watchPosition`. | { token: string, code: string, message: string } |
| `system-sleep` | The Mac is going to sleep. Turned on by `power.watchSystem`. | {} |
| `system-wake` | The Mac woke up. Turned on by `power.watchSystem`. | {} |
| `screens-sleep` | The displays went to sleep. Turned on by `power.watchSystem`. | {} |
| `screens-wake` | The displays woke up. Turned on by `power.watchSystem`. | {} |
| `screen-lock` | The screen was locked. Turned on by `power.watchSystem`. | {} |
| `screen-unlock` | The screen was unlocked. Turned on by `power.watchSystem`. | {} |
| `process-state` | The shipped program changed state (started, crashed, restarting, failed). | [ProcessInfo](#processinfo) |
| `update-pending` | An update is ready but held by holdUpdates(true); it is applied when the hold is released. | { version: string \| null } |

## Error codes

| Code | Meaning |
| --- | --- |
| `E_UNKNOWN_METHOD` | No such bridge method or namespace. |
| `E_BAD_PARAMS` | Parameters are missing or of the wrong type. |
| `E_UNSUPPORTED` | The host does not support this (for example an API version mismatch). |
| `E_UNAVAILABLE` | Temporarily impossible: no window, device not connected, system refused. |
| `E_DENIED` | Not allowed: foreign origin, permission not declared in the manifest, or the user said no. |
| `E_CANCELLED` | The user cancelled the dialog or the device picker. |
| `E_TIMEOUT` | The host never answered the envelope (lost reply); generated by bootstrap.js after a timeout, native never returns it. |

## Manifest permissions

Declared as `"epwa": {"permissions": [...]}` in `manifest.webmanifest`.

| Permission | The app may use | Asks the person |
| --- | --- | --- |
| `files` | files and folders you choose | no |
| `network` | direct connections to servers and devices on the network | no |
| `bluetooth` | Bluetooth devices you choose | no |
| `usb` | USB devices you choose | no |
| `hid` | HID devices you choose | no |
| `hid-input` | keyboard and mouse input from HID devices — the app can see every key you press on them | yes |
| `serial` | serial ports (Arduino and the like) you choose | no |
| `midi` | MIDI devices | no |
| `notifications` | notifications | no |
| `camera` | the camera, with your permission | yes |
| `microphone` | the microphone, with your permission | yes |
| `location` | your location, with your permission | yes |
| `clipboard-read` | reading the clipboard | no |
| `screen` | screen sharing — you pick what to show | no |
| `printers` | printing directly to your printers (labels, receipts) | no |
| `signature` | your electronic signature (GOST tokens, smart cards, certificates in the system) — you confirm each signature | yes |
| `keys` | cryptographic keys bound to this device (they cannot be exported) | no |
| `process` | running a helper program shipped with the app on this computer (it listens only on this computer and only the app can reach it) | no |
| `kiosk` | kiosk mode — full screen that cannot be closed without the administrator PIN the app sets | no |

## Capabilities

`(await epwa.getInfo()).capabilities` reports this list plus the namespaces the app actually got.

`{'name': 'dragRegions', 'platforms': {'linux': {'status': 'planned'}, 'windows': {'status': 'supported'}}}`, `{'name': 'trafficLights', 'platforms': {'linux': {'status': 'planned'}, 'windows': {'status': 'supported'}}}`, `{'name': 'titlebarArea', 'platforms': {'linux': {'status': 'planned'}, 'windows': {'status': 'supported'}}}`, `{'name': 'window', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Same shared Rust code as Windows; the Linux runner has not been run live.', 'ru': 'Тот же общий Rust-код, что у Windows; на живом Linux не запускалось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Reported in getInfo().capabilities by the Rust host; the window methods behind it are registered. Not verified live on Windows.', 'ru': 'Объявляется в getInfo().capabilities Rust-хостом; оконные методы за ней зарегистрированы. На живой Windows не проверялось.'}}}}`, `{'name': 'closeGuard', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Same shared Rust code as Windows; the Linux runner has not been run live.', 'ru': 'Тот же общий Rust-код, что у Windows; на живом Linux не запускалось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Reported in getInfo().capabilities by the Rust host; the window methods behind it are registered. Not verified live on Windows.', 'ru': 'Объявляется в getInfo().capabilities Rust-хостом; оконные методы за ней зарегистрированы. На живой Windows не проверялось.'}}}}`, `{'name': 'backgroundMode', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Same shared Rust code as Windows; the Linux runner has not been run live.', 'ru': 'Тот же общий Rust-код, что у Windows; на живом Linux не запускалось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Reported in getInfo().capabilities by the Rust host; the window methods behind it are registered. Not verified live on Windows.', 'ru': 'Объявляется в getInfo().capabilities Rust-хостом; оконные методы за ней зарегистрированы. На живой Windows не проверялось.'}}}}`, `{'name': 'menu', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Same shared Rust code as Windows; the Linux runner has not been run live.', 'ru': 'Тот же общий Rust-код, что у Windows; на живом Linux не запускалось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Reported in getInfo().capabilities by the Rust host; the window methods behind it are registered. Not verified live on Windows.', 'ru': 'Объявляется в getInfo().capabilities Rust-хостом; оконные методы за ней зарегистрированы. На живой Windows не проверялось.'}}}}`, `dockMenu`, `{'name': 'mediaSession', 'platforms': {'linux': {'status': 'planned', 'note': {'en': 'Not implemented: no host code. Whether navigator.mediaSession reaches MPRIS depends on the WebKitGTK build (MPRIS support is a build option); a host-side MPRIS service over D-Bus would need a page shim around navigator.mediaSession and has not been built.', 'ru': 'Не реализовано: кода хоста нет. Доходит ли navigator.mediaSession до MPRIS, зависит от сборки WebKitGTK (поддержка MPRIS - параметр сборки); свой сервис MPRIS по D-Bus потребовал бы шима вокруг navigator.mediaSession и не сделан.'}}, 'windows': {'status': 'partial', 'note': {'en': "No host code, as on macOS: navigator.mediaSession is the page's API. WebView2 (Chromium) publishes it to the Windows System Media Transport Controls and receives the media keys itself. Registered in the Rust host's capabilities; not verified live on Windows, and it depends on the installed WebView2 runtime.", 'ru': 'Кода хоста нет, как и на macOS: navigator.mediaSession - API самой страницы. WebView2 (Chromium) сам публикует его в системные элементы управления мультимедиа Windows и получает медиаклавиши. Объявлено в возможностях Rust-хоста; на живой Windows не проверялось, зависит от установленного рантайма WebView2.'}}}}`, `{'name': 'windowSize', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Same shared Rust code as Windows; the Linux runner has not been run live.', 'ru': 'Тот же общий Rust-код, что у Windows; на живом Linux не запускалось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Reported in getInfo().capabilities by the Rust host; the window methods behind it are registered. Not verified live on Windows.', 'ru': 'Объявляется в getInfo().capabilities Rust-хостом; оконные методы за ней зарегистрированы. На живой Windows не проверялось.'}}}}`, `{'name': 'alwaysOnTop', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Linux. Wayland compositors may ignore the request.', 'ru': 'Зарегистрировано в Rust-хосте; на живом Linux не проверялось. Композиторы Wayland могут игнорировать запрос.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Windows.', 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось.'}}}}`, `{'name': 'fullScreen', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Linux.', 'ru': 'Зарегистрировано в Rust-хосте; на живом Linux не проверялось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Windows.', 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось.'}}}}`, `{'name': 'dockIcon', 'platforms': {'linux': {'status': 'unsupported', 'note': {'en': 'There is no Dock whose icon could be replaced on Linux desktops.', 'ru': 'На рабочих столах Linux нет Dock, иконку которого можно заменить.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Windows. Replaces the window icon (taskbar button, Alt+Tab) with the page image, cropped to a square, instead of drawing it over the base icon; PNG and JPEG only.', 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось. Заменяет иконку окна (кнопка панели задач, Alt+Tab) картинкой страницы, обрезанной до квадрата, а не рисует поверх исходной; только PNG и JPEG.'}}}}`, `{'name': 'statusItem', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Linux. Via StatusNotifierItem (AppIndicator, needs libayatana-appindicator at run time); GNOME shows it only with the AppIndicator extension (preinstalled on Ubuntu). The icon is the app icon.', 'ru': 'Зарегистрировано в Rust-хосте; на живом Linux не проверялось. Через StatusNotifierItem (AppIndicator, нужна libayatana-appindicator при запуске); в GNOME показывается только с расширением AppIndicator (в Ubuntu предустановлено). Значок — иконка приложения.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Windows. The icon is the app icon (no SF Symbols); title is the tooltip when tooltip is empty.', 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось. Значок — иконка приложения (SF Symbols нет); title служит подсказкой, если tooltip пуст.'}}}}`, `windowMaterial`, `{'name': 'dockProgress', 'platforms': {'linux': {'status': 'unsupported', 'note': {'en': 'Only a few desktop shells expose it (Unity).', 'ru': 'Есть только у отдельных оболочек (Unity).'}}, 'windows': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Windows. ITaskbarList3: the bar is system-coloured, so color picks the nearest of three states (green normal, yellow paused, red error).', 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось. ITaskbarList3: цвет полосы задаёт система, поэтому color выбирает ближайшее из трёх состояний (зелёный, жёлтый, красный).'}}}}`, `{'name': 'globalShortcuts', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Linux. X11 only (XGrabKey): Wayland has no key grabbing, so setGlobalShortcuts answers E_UNSUPPORTED there.', 'ru': 'Зарегистрировано в Rust-хосте; на живом Linux не проверялось. Только X11 (XGrabKey): в Wayland нет захвата клавиш, поэтому setGlobalShortcuts отвечает E_UNSUPPORTED.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Windows.', 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось.'}}}}`, `{'name': 'contextMenu', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Same shared Rust code as Windows; the Linux runner has not been run live.', 'ru': 'Тот же общий Rust-код, что у Windows; на живом Linux не запускалось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Reported in getInfo().capabilities by the Rust host; the window methods behind it are registered. Not verified live on Windows.', 'ru': 'Объявляется в getInfo().capabilities Rust-хостом; оконные методы за ней зарегистрированы. На живой Windows не проверялось.'}}}}`, `{'name': 'clipboard', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Same Rust host code as on Windows; not verified on live Linux.', 'ru': 'Тот же код Rust-хоста, что на Windows; на живом Linux не проверялось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Reported through the clipboard namespace (epwa.clipboard.*, partial). The copyToClipboard window method is tracked separately.', 'ru': 'Объявляется через пространство clipboard (epwa.clipboard.*, partial). Оконный метод copyToClipboard ведётся отдельной записью.'}}}}`, `haptic`, `{'name': 'windowFrames', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Linux. Slots live in window-frames.json (main slot in window-geometry.json); the resize is not animated; Wayland compositors may ignore the position.', 'ru': 'Зарегистрировано в Rust-хосте; на живом Linux не проверялось. Слоты лежат в window-frames.json (основной — в window-geometry.json); без анимации размера; композиторы Wayland могут игнорировать положение.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Registered in the Rust host; not verified live on Windows. Slots live in window-frames.json (main slot in window-geometry.json); the resize is not animated.', 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось. Слоты лежат в window-frames.json (основной — в window-geometry.json); без анимации размера.'}}}}`, `about`, `{'name': 'print', 'platforms': {'linux': {'status': 'partial', 'note': {'en': 'Same Rust host code as on Windows; not verified on live Linux.', 'ru': 'Тот же код Rust-хоста, что на Windows; на живом Linux не проверялось.'}}, 'windows': {'status': 'partial', 'note': {'en': 'Reported by the Windows Rust host; the print method is registered. Not verified live on Windows.', 'ru': 'Объявляется Rust-хостом на Windows; метод print зарегистрирован. На живой Windows не проверялось.'}}}}`, `findHandling`, `settings`, `{'name': 'fileDrop', 'platforms': {'linux': {'status': 'partial', 'note': {'en': "Registered in the Rust host; not verified live on Linux. Via wry's drag-drop handler (the page keeps its own drop). Needs the files permission.", 'ru': 'Зарегистрировано в Rust-хосте; на живом Linux не проверялось. Через обработчик drag-drop у wry (собственный drop страницы сохраняется). Нужно разрешение files.'}}, 'windows': {'status': 'partial', 'note': {'en': "Registered in the Rust host; not verified live on Windows. A script in the page catches the real drop and hands the files to WebView2 (ICoreWebView2File.Path, runtime 1.0.1262+); wry's own drag handler is not used because it disables the page's HTML5 drag and drop. Needs the files permission.", 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось. Скрипт страницы ловит настоящий drop и отдаёт файлы WebView2 (ICoreWebView2File.Path, рантайм 1.0.1262+); собственный обработчик wry не используется: он отключает HTML5 drag and drop страницы. Нужно разрешение files.'}}}}`, `{'name': 'dragSources', 'platforms': {'linux': {'status': 'planned', 'note': {'en': 'Not implemented on Linux yet: the same page-driven approach would need a GTK drag source (gtk_drag_begin_with_coordinates) fed by WebKitGTK mouse events, which has not been built or verified.', 'ru': 'На Linux пока не реализовано: тот же приём (страница ловит мышь) потребовал бы источника GTK (gtk_drag_begin_with_coordinates) по мышиным событиям WebKitGTK; не сделан и не проверен.'}}, 'windows': {'status': 'partial', 'note': {'en': "Registered in the Rust host; not verified live on Windows. WebView2 hands the mouse to the page, so a page script detects the press and the 3 px threshold over the declared rectangles and the host starts an OLE DoDragDrop (IDataObject from the shell: CF_HDROP and friends, plus the page's text as CF_UNICODETEXT) from the window loop; the page's own HTML5 drag inside a declared area is suppressed. Differences: no custom drag image, only text items (not arbitrary formats), move is not offered. Needs the files permission for files.", 'ru': 'Зарегистрировано в Rust-хосте; на живой Windows не проверялось. WebView2 отдаёт мышь странице, поэтому скрипт страницы ловит нажатие и порог в 3 px над объявленными прямоугольниками, а хост из цикла окна начинает OLE DoDragDrop (IDataObject от оболочки: CF_HDROP и др., плюс строка страницы как CF_UNICODETEXT); собственный HTML5-drag страницы внутри объявленной области гасится. Отличия: нет своей картинки под курсором, из items только текст (не произвольные форматы), move не предлагается. Файлам нужно разрешение files.'}}}}`

## Web API shims

Standard APIs Pier implements on top of the bridge.

| Replaces | Built on | When | Note |
| --- | --- | --- | --- |
| `window.print` | `print` | always | WKWebView has window.print but it does nothing, so the shim is installed unconditionally. |
| `navigator.wakeLock` | `power.preventSleep`, `power.allowSleep` | only if the platform has none | Screen Wake Lock API over epwa.power; sentinels auto-release when the document is hidden. |
| `window.launchQueue` | `launch.read` | only if the platform has none | Launch Queue for file_handlers: handles with getFile(); up to 64 MB per file. |
| `window.Notification` | `notifications.show`, `notifications.clear`, `notifications.getPermission`, `notifications.requestPermission` | only if the platform has none | Notification API over epwa.notifications; tag maps to the native id. |
| `navigator.setAppBadge / navigator.clearAppBadge` | `app.setBadge` | only if the platform has none | Badging API; errors are swallowed the way browsers do. |
| `navigator.share` | `app.share` | only if the platform has none | Web Share API without files; no data is a TypeError. |
| `navigator.geolocation` | `location.getCurrentPosition`, `location.watchPosition`, `location.clearWatch` | always | Installed unconditionally: WKWebView has geolocation before macOS 27 but requests never complete. |
| `navigator.requestMIDIAccess` | `midi.access`, `midi.open`, `midi.close`, `midi.send` | only if the platform has none | Web MIDI API over epwa.midi: MIDIAccess, MIDIInput/MIDIOutput, onmidimessage. |
| `navigator.hid` | `hid.getDevices`, `hid.requestDevice`, `hid.forget`, `hid.open`, `hid.close`, `hid.sendReport`, `hid.sendFeatureReport`, `hid.receiveFeatureReport` | only if the platform has none | WebHID over epwa.hid: navigator.hid, HIDDevice, inputreport, connect/disconnect. |
| `window.cadesplugin` | `sign.certificates`, `sign.sign`, `sign.verify`, `sign.inspect` | only if the platform has none | CryptoPro browser plug-in API (window.cadesplugin, async model: CreateObjectAsync, Store, CPSigner, CadesSignedData, HashedData) over epwa.sign. Installed only when the manifest declares the signature permission; the page never supplies a PIN. |
| `navigator.mediaDevices.getDisplayMedia` |  | always | Screen sharing is unavailable: the shim rejects with NotSupportedError instead of WebKit hanging or silently capturing the app's own window. |

## Structures

### Rect

| Field | Type | Required |
| --- | --- | --- |
| `x` | number | yes |
| `y` | number | yes |
| `width` | number | yes |
| `height` | number | yes |

### TrafficLights

| Field | Type | Required |
| --- | --- | --- |
| `visible` | boolean | yes |
| `offsetX` | number | yes |
| `offsetY` | number | yes |
| `color` | `light` \| `dark` \| `auto` | yes |

### WindowState

| Field | Type | Required |
| --- | --- | --- |
| `focused` | boolean | yes |
| `maximized` | boolean | yes |
| `fullscreen` | boolean | yes |
| `minimized` | boolean | yes |
| `alwaysOnTop` | boolean | yes |
| `width` | number | yes |
| `height` | number | yes |

### MenuItem

A menu item, or { separator: true }.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | no |
| `title` | string | no |
| `key` | string | no |
| `modifiers` | `cmd` \| `shift` \| `alt` \| `ctrl`[] | no |
| `enabled` | boolean | no |
| `checked` | boolean | no |
| `separator` | boolean | no |

### MenuSpec

| Field | Type | Required |
| --- | --- | --- |
| `title` | string | yes |
| `items` | [MenuItem](#menuitem)[] | yes |

### StatusItemSpec

| Field | Type | Required |
| --- | --- | --- |
| `symbol` | string | no |
| `title` | string | no |
| `tooltip` | string | no |
| `items` | [MenuItem](#menuitem)[] | no |

### ShortcutSpec

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `key` | string | yes |
| `modifiers` | string[] | no |

### AboutLink

| Field | Type | Required |
| --- | --- | --- |
| `title` | string | yes |
| `url` | string | yes |

### Handle

File grant from dialog.open/save, dropped or launch files, or fs.appData; carries the absolute path.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `kind` | `file` \| `directory` | yes |
| `path` | string | yes |

### DirEntry

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `kind` | `file` \| `directory` | yes |
| `size` | integer | yes |
| `modified` | number | yes |

### StatEntry

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `kind` | `file` \| `directory` | yes |
| `size` | integer | yes |
| `modified` | number | yes |
| `created` | number | yes |

### NetStatus

| Field | Type | Required |
| --- | --- | --- |
| `online` | boolean | yes |
| `expensive` | boolean | yes |
| `constrained` | boolean | yes |
| `interfaces` | `wifi` \| `wired` \| `cellular` \| `other`[] | yes |

### NetService

A Bonjour service instance found by net.browse.

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `type` | string | yes |
| `domain` | string | yes |

### SerialPort

| Field | Type | Required |
| --- | --- | --- |
| `path` | string | yes |
| `name` | string | yes |
| `vendorId` | integer | no |
| `productId` | integer | no |
| `serialNumber` | string | no |

### UsbDevice

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `vendorId` | integer | yes |
| `productId` | integer | yes |
| `productName` | string | no |
| `manufacturerName` | string | no |
| `serialNumber` | string | no |
| `deviceClass` | integer | no |

### UsbFilter

| Field | Type | Required |
| --- | --- | --- |
| `vendorId` | integer | no |
| `productId` | integer | no |
| `classCode` | integer | no |

### HidReport

A report inside a collection; reportSize is the body length in bytes.

| Field | Type | Required |
| --- | --- | --- |
| `reportId` | integer | yes |
| `reportSize` | integer | yes |

### HidCollection

A top-level collection of the device.

| Field | Type | Required |
| --- | --- | --- |
| `usagePage` | integer | yes |
| `usage` | integer | yes |
| `inputReports` | [HidReport](#hidreport)[] | yes |
| `outputReports` | [HidReport](#hidreport)[] | yes |
| `featureReports` | [HidReport](#hidreport)[] | yes |

### HidDevice

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `vendorId` | integer | yes |
| `productId` | integer | yes |
| `productName` | string | no |
| `serialNumber` | string | no |
| `collections` | [HidCollection](#hidcollection)[] | yes |

### HidFilter

| Field | Type | Required |
| --- | --- | --- |
| `vendorId` | integer | no |
| `productId` | integer | no |
| `usagePage` | integer | no |
| `usage` | integer | no |

### BluetoothDevice

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |

### BluetoothFilter

| Field | Type | Required |
| --- | --- | --- |
| `services` | string[] | no |
| `name` | string | no |
| `namePrefix` | string | no |

### BluetoothService

| Field | Type | Required |
| --- | --- | --- |
| `uuid` | string | yes |
| `characteristics` | { uuid: string, properties: string[] }[] | yes |

### MidiPort

A MIDI port as midi.access lists it.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `manufacturer` | string | yes |
| `connected` | boolean | yes |

### MidiPortState

A MIDI port in a midi-statechange payload: same fields plus its direction.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `manufacturer` | string | yes |
| `type` | `input` \| `output` | yes |
| `connected` | boolean | yes |

### Coords

| Field | Type | Required |
| --- | --- | --- |
| `latitude` | number | yes |
| `longitude` | number | yes |
| `accuracy` | number | yes |
| `altitude` | number | no |
| `altitudeAccuracy` | number | no |
| `speed` | number | no |
| `heading` | number | no |

### Position

| Field | Type | Required |
| --- | --- | --- |
| `coords` | [Coords](#coords) | yes |
| `timestamp` | number | yes |

### PermissionState

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `declared` | boolean | yes |
| `state` | `granted` \| `prompt` \| `denied` | yes |

### NotificationAction

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `title` | string | yes |
| `destructive` | boolean | no |

### NotificationAttachment

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | no |
| `data` | string | no |
| `handle` | string | no |

### NotificationSchedule

| Field | Type | Required |
| --- | --- | --- |
| `at` | number | no |
| `seconds` | number | no |

### LaunchAtLogin

| Field | Type | Required |
| --- | --- | --- |
| `enabled` | boolean | yes |
| `state` | `enabled` \| `disabled` \| `requiresApproval` \| `notFound` | yes |

### BackgroundDelivery

| Field | Type | Required |
| --- | --- | --- |
| `enabled` | boolean | yes |
| `agentInstalled` | boolean | yes |

### AppRecord

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `bundleId` | string | yes |
| `path` | string | yes |
| `startURL` | string \| null | yes |
| `manifestURL` | string \| null | yes |
| `permissions` | string[] | yes |
| `icon` | string \| null | yes |
| `installed` | number \| null | yes |
| `lastOpened` | number \| null | yes |

### DiagnosticsApp

| Field | Type | Required |
| --- | --- | --- |
| `bundleId` | string | yes |
| `name` | string | yes |
| `runtimeVersion` | string \| null | yes |
| `hostVersion` | string \| null | yes |
| `outdated` | boolean | yes |
| `permissions` | string[] | yes |

### Binary

Binary payload on the wire.

| Field | Type | Required |
| --- | --- | --- |
| `data` | string | yes |
| `encoding` | `utf8` \| `base64` | yes |

### DragItem

Page data for a drag session: a MIME type or UTI and its string payload.

| Field | Type | Required |
| --- | --- | --- |
| `type` | string | yes |
| `data` | string | yes |

### DragSource

A page area that can be dragged out of the window.

| Field | Type | Required |
| --- | --- | --- |
| `rect` | [Rect](#rect) | yes |
| `files` | handle[] | no |
| `items` | [DragItem](#dragitem)[] | no |
| `image` | string | no |

### ClipboardItem

One representation of clipboard content.

| Field | Type | Required |
| --- | --- | --- |
| `type` | `text/plain` \| `text/html` \| `image/png` \| `text/uri-list` \| `application/x-epwa-file` | yes |
| `data` | string | no |
| `encoding` | `utf8` \| `base64` | no |
| `handle` | [Handle](#handle) | no |

### PrinterInfo

A system print queue as printer.list reports it.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `default` | boolean | yes |
| `network` | boolean | yes |
| `state` | `idle` \| `printing` \| `stopped` | yes |

### SignName

X.500 name of a certificate with the Russian registry and EU eIDAS fields; absent fields are omitted.

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | no |
| `commonName` | string | no |
| `surname` | string | no |
| `givenName` | string | no |
| `organization` | string | no |
| `unit` | string | no |
| `title` | string | no |
| `inn` | string | no |
| `innLe` | string | no |
| `ogrn` | string | no |
| `ogrnip` | string | no |
| `snils` | string | no |
| `email` | string | no |
| `country` | string | no |
| `region` | string | no |
| `locality` | string | no |
| `serialNumber` | string | no |
| `organizationIdentifier` | string | no |

### SignCertificate

A signing certificate: GOST (kind: "gost", from a token, a CryptoPro container or the CryptoPro CSP personal store) or X.509 (kind: "x509", RSA/ECDSA from the system store or a smart card). From a listing source is set; from a signature it is not.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `kind` | `gost` \| `x509` | yes |
| `subject` | [SignName](#signname) | yes |
| `issuer` | [SignName](#signname) | yes |
| `notBefore` | number | yes |
| `notAfter` | number | yes |
| `valid` | boolean | yes |
| `serial` | string | yes |
| `thumbprintStreebog` | string | no |
| `thumbprintSha256` | string | no |
| `algorithm` | `gost2012-256` \| `gost2012-512` \| `rsa` \| `ecdsa-p256` \| `ecdsa-p384` \| `ecdsa-p521` \| `ed25519` \| `other` | yes |
| `keySize` | integer | no |
| `keyUsage` | string[] | no |
| `qualified` | boolean | no |
| `source` | `token` \| `disk` \| `cryptopro` \| `keychain` \| `windows-store` \| `pkcs11` | no |
| `provider` | `cryptopro` \| `jex` \| `system` | no |
| `removable` | boolean | no |
| `hardware` | boolean | no |
| `reader` | string | no |
| `containerName` | string | no |
| `der` | string | yes |

### SignReader

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `cardPresent` | boolean | yes |
| `containers` | integer | yes |
| `error` | string | no |

### SignSigner

A signer in a sign.verify report.

| Field | Type | Required |
| --- | --- | --- |
| `certificate` | [SignCertificate](#signcertificate) | yes |
| `signingTime` | number | no |
| `timestampTime` | number | no |
| `signatureValid` | boolean | yes |
| `certificateValidNow` | boolean | yes |
| `chainOk` | boolean | yes |
| `chainDepth` | integer | yes |
| `root` | string | no |
| `revocation` | `good` \| `revoked` \| `unknown` \| `not-checked` | yes |
| `revocationReason` | string | no |

### SignVerifyReport

| Field | Type | Required |
| --- | --- | --- |
| `valid` | boolean | yes |
| `profile` | `bes` \| `t` \| `xlt1` \| `a` | yes |
| `detached` | boolean | yes |
| `signers` | [SignSigner](#signsigner)[] | yes |
| `errors` | string[] | yes |

### SignInspection

| Field | Type | Required |
| --- | --- | --- |
| `profile` | `bes` \| `t` \| `xlt1` \| `a` | yes |
| `detached` | boolean | yes |
| `content` | string | no |
| `signers` | { certificate: [SignCertificate](#signcertificate), signingTime?: number, timestampTime?: number, digestAlgorithm: string, signatureAlgorithm: string }[] | yes |
| `certificates` | [SignCertificate](#signcertificate)[] | yes |
| `archiveTimestamps` | number[] | yes |

### ProcessInfo

| Field | Type | Required |
| --- | --- | --- |
| `state` | `none` \| `downloading` \| `starting` \| `running` \| `restarting` \| `failed` \| `stopped` | yes |
| `url` | string \| null | yes |
| `token` | string \| null | yes |
| `restarts` | integer | yes |
| `pid` | integer \| null | yes |
| `error` | string \| null | yes |

### KioskState

| Field | Type | Required |
| --- | --- | --- |
| `enabled` | boolean | yes |

### UpdateHoldState

| Field | Type | Required |
| --- | --- | --- |
| `held` | boolean | yes |
| `pending` | boolean | yes |

