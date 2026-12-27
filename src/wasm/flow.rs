#![no_std]

/* Motor numérico puro. Sin E/S, red, asignaciones, secretos ni telemetría. */
#[no_mangle]
pub extern "C" fn flow_x(x: f64, y: f64, phase: f64) -> f64 {
    (y - 0.5) * 0.003 + (phase - 0.5) * 0.0004 - (x - 0.5) * 0.00012
}

#[no_mangle]
pub extern "C" fn flow_y(x: f64, y: f64, phase: f64) -> f64 {
    (0.5 - x) * 0.003 + (phase - 0.5) * 0.00036 - (y - 0.5) * 0.00012
}

#[panic_handler]
fn panic(_: &core::panic::PanicInfo<'_>) -> ! {
    core::arch::wasm32::unreachable()
}
