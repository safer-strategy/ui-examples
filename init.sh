#!/usr/bin/env bash
#
# Landing Page Example Gallery - Project Management
# v1.0 MVP
#

set -e

# ─────────────────────────────────────────────────────────────
# Colors and Formatting
# ─────────────────────────────────────────────────────────────

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
CYAN='\033[0;36m'
BOLD='\033[1m'
DIM='\033[2m'
NC='\033[0m' # No Color

# ─────────────────────────────────────────────────────────────
# Configuration
# ─────────────────────────────────────────────────────────────

PROJECT_NAME="Landing Page Example Gallery"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="$PROJECT_DIR/.dev-server.pid"
LOG_FILE="$PROJECT_DIR/.dev-server.log"
DEFAULT_PORT=5173

# ─────────────────────────────────────────────────────────────
# Helper Functions
# ─────────────────────────────────────────────────────────────

print_header() {
    echo ""
    echo -e "${CYAN}╭─────────────────────────────────────────────────────────╮${NC}"
    echo -e "${CYAN}│${NC}  ${BOLD}${MAGENTA}$PROJECT_NAME${NC}                      ${CYAN}│${NC}"
    echo -e "${CYAN}│${NC}  ${DIM}v1.0 MVP${NC}                                            ${CYAN}│${NC}"
    echo -e "${CYAN}╰─────────────────────────────────────────────────────────╯${NC}"
    echo ""
}

print_section() {
    echo -e "\n${BOLD}${BLUE}▸ $1${NC}\n"
}

print_success() {
    echo -e "  ${GREEN}✓${NC} $1"
}

print_info() {
    echo -e "  ${CYAN}ℹ${NC} $1"
}

print_warning() {
    echo -e "  ${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "  ${RED}✗${NC} $1"
}

print_url() {
    echo -e "  ${MAGENTA}→${NC} ${BOLD}$1${NC}"
}

is_server_running() {
    if [ -f "$PID_FILE" ]; then
        local pid=$(cat "$PID_FILE")
        if ps -p "$pid" > /dev/null 2>&1; then
            return 0
        fi
    fi
    return 1
}

get_server_pid() {
    if [ -f "$PID_FILE" ]; then
        cat "$PID_FILE"
    fi
}

# ─────────────────────────────────────────────────────────────
# Commands
# ─────────────────────────────────────────────────────────────

cmd_start() {
    print_section "Starting Development Server"

    cd "$PROJECT_DIR"

    if is_server_running; then
        print_warning "Server is already running (PID: $(get_server_pid))"
        cmd_urls
        return 0
    fi

    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        print_info "Installing dependencies..."
        npm install
    fi

    # Start the dev server in background
    nohup npm run dev > "$LOG_FILE" 2>&1 &
    echo $! > "$PID_FILE"

    print_success "Server starting (PID: $(get_server_pid))"
    print_info "Waiting for server to be ready..."

    # Wait for server to be ready
    local attempts=0
    local max_attempts=30
    while [ $attempts -lt $max_attempts ]; do
        if curl -s "http://localhost:$DEFAULT_PORT" > /dev/null 2>&1; then
            break
        fi
        sleep 0.5
        attempts=$((attempts + 1))
    done

    if [ $attempts -eq $max_attempts ]; then
        print_error "Server failed to start. Check $LOG_FILE"
        return 1
    fi

    print_success "Server is ready!"
    cmd_urls
}

cmd_stop() {
    print_section "Stopping Development Server"

    if ! is_server_running; then
        print_info "Server is not running"
        rm -f "$PID_FILE"
        return 0
    fi

    local pid=$(get_server_pid)
    kill "$pid" 2>/dev/null || true

    # Wait for process to terminate
    local attempts=0
    while [ $attempts -lt 10 ] && ps -p "$pid" > /dev/null 2>&1; do
        sleep 0.5
        attempts=$((attempts + 1))
    done

    # Force kill if still running
    if ps -p "$pid" > /dev/null 2>&1; then
        kill -9 "$pid" 2>/dev/null || true
    fi

    rm -f "$PID_FILE"
    print_success "Server stopped"
}

cmd_restart() {
    cmd_stop
    cmd_start
}

cmd_status() {
    print_section "Server Status"

    if is_server_running; then
        print_success "Server is ${GREEN}running${NC} (PID: $(get_server_pid))"
        cmd_urls
    else
        print_info "Server is ${DIM}stopped${NC}"
    fi
}

cmd_urls() {
    print_section "Test URLs"

    local base="http://localhost:$DEFAULT_PORT"

    echo -e "  ${DIM}Gallery (home)${NC}"
    print_url "$base/"
    echo ""

    echo -e "  ${DIM}Example Previews${NC}"
    print_url "$base/preview/minimal-saas"
    print_url "$base/preview/bold-agency"
    print_url "$base/preview/developer-portfolio"
    echo ""

    echo -e "  ${DIM}Randomizer${NC}"
    print_url "$base/?tab=randomize"
    echo ""
}

cmd_clean() {
    print_section "Cleaning Caches"

    cd "$PROJECT_DIR"

    # Stop server if running
    if is_server_running; then
        print_info "Stopping server first..."
        cmd_stop
    fi

    # Vite cache
    if [ -d "node_modules/.vite" ]; then
        rm -rf "node_modules/.vite"
        print_success "Cleared Vite cache"
    else
        print_info "Vite cache already clean"
    fi

    # TypeScript build info
    if [ -f "tsconfig.tsbuildinfo" ]; then
        rm -f "tsconfig.tsbuildinfo"
        print_success "Cleared TypeScript build info"
    fi

    # Build output
    if [ -d "dist" ]; then
        rm -rf "dist"
        print_success "Cleared build output (dist/)"
    else
        print_info "Build output already clean"
    fi

    # Log file
    if [ -f "$LOG_FILE" ]; then
        rm -f "$LOG_FILE"
        print_success "Cleared server log"
    fi

    print_success "Cache cleanup complete"
}

cmd_build() {
    print_section "Building for Production"

    cd "$PROJECT_DIR"

    print_info "Running TypeScript check and Vite build..."
    npm run build

    print_success "Build complete!"
    print_info "Output: ${PROJECT_DIR}/dist/"

    # Show build size
    if [ -d "dist" ]; then
        local size=$(du -sh dist | cut -f1)
        print_info "Bundle size: $size"
    fi
}

cmd_screenshots() {
    print_section "Generating Screenshots"

    cd "$PROJECT_DIR"

    local was_running=false
    if is_server_running; then
        was_running=true
    else
        print_info "Starting server for screenshots..."
        cmd_start > /dev/null
    fi

    print_info "Running Playwright screenshot generation..."
    npm run screenshots

    print_success "Screenshots generated!"
    print_info "Output: ${PROJECT_DIR}/public/screenshots/"

    # List generated files
    echo ""
    echo -e "  ${DIM}Generated files:${NC}"
    for f in public/screenshots/*.png; do
        if [ -f "$f" ]; then
            local size=$(du -h "$f" | cut -f1)
            echo -e "    ${GREEN}•${NC} $(basename "$f") ${DIM}($size)${NC}"
        fi
    done
}

cmd_logs() {
    print_section "Server Logs"

    if [ -f "$LOG_FILE" ]; then
        tail -50 "$LOG_FILE"
    else
        print_info "No log file found"
    fi
}

cmd_help() {
    print_header

    echo -e "${BOLD}Usage:${NC} ./init.sh ${CYAN}<command>${NC}"
    echo ""
    echo -e "${BOLD}Commands:${NC}"
    echo ""
    echo -e "  ${CYAN}start${NC}        Start the development server"
    echo -e "  ${CYAN}stop${NC}         Stop the development server"
    echo -e "  ${CYAN}restart${NC}      Restart the development server"
    echo -e "  ${CYAN}status${NC}       Check if server is running"
    echo -e "  ${CYAN}urls${NC}         Show test URLs"
    echo ""
    echo -e "  ${CYAN}clean${NC}        Clear all caches (Vite, TypeScript, dist)"
    echo -e "  ${CYAN}build${NC}        Build for production"
    echo -e "  ${CYAN}screenshots${NC}  Regenerate gallery screenshots"
    echo ""
    echo -e "  ${CYAN}logs${NC}         Show recent server logs"
    echo -e "  ${CYAN}help${NC}         Show this help message"
    echo ""
    echo -e "${BOLD}Examples:${NC}"
    echo ""
    echo -e "  ${DIM}# Start server and open browser${NC}"
    echo -e "  ./init.sh start"
    echo ""
    echo -e "  ${DIM}# Clean everything and rebuild${NC}"
    echo -e "  ./init.sh clean && ./init.sh build"
    echo ""
    echo -e "  ${DIM}# Quick restart${NC}"
    echo -e "  ./init.sh restart"
    echo ""
}

# ─────────────────────────────────────────────────────────────
# Main
# ─────────────────────────────────────────────────────────────

main() {
    local command="${1:-help}"

    case "$command" in
        start)       cmd_start ;;
        stop)        cmd_stop ;;
        restart)     cmd_restart ;;
        status)      cmd_status ;;
        urls)        print_header; cmd_urls ;;
        clean)       cmd_clean ;;
        build)       cmd_build ;;
        screenshots) cmd_screenshots ;;
        logs)        cmd_logs ;;
        help|--help|-h)
            cmd_help ;;
        *)
            print_error "Unknown command: $command"
            echo ""
            cmd_help
            exit 1
            ;;
    esac
}

main "$@"
