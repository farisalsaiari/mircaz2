#!/bin/bash

echo "🚀 Starting all mircaz development servers..."
echo "============================================="

# Array of apps with their paths and ports
declare -a apps=(
    "apps/public/landing-page/web:3000:Landing Page"
    "apps/internal/admin-console/web:3001:Admin Console"
    "apps/client/merchant-app/web:3002:Merchant App"
    "apps/client/cashier-app/web:3003:Cashier App"
    "apps/client/courier-app/web:3004:Courier App"
    "apps/client/customer-app/web:3005:Customer App"
    "apps/client/facing-display/web:3006:Facing Display"
    "apps/client/kiosk-app/web:3007:Kiosk App"
    "apps/client/kitchen-app/web:3008:Kitchen App"
    "apps/client/notifier-app/web:3009:Notifier App"
    "apps/client/repairer-app/web:3010:Repairer App"
    "apps/client/staff-app/web:3011:Staff App"
    "apps/client/waiter-app/web:3012:Waiter App"
    "apps/internal/support-app/web:3013:Support App"
    "apps/internal/training-app/web:3014:Training App"
    "apps/public/marketing-app:3015:Marketing App"
)

echo "Starting development servers..."
echo ""

# Start each app in background
for app_info in "${apps[@]}"; do
    IFS=':' read -r app_path port app_name <<< "$app_info"
    
    if [ -d "$app_path" ]; then
        echo "🌐 Starting $app_name on http://localhost:$port"
        cd "$app_path" && pnpm run dev > "/tmp/mircaz-$port.log" 2>&1 &
        cd - > /dev/null
        sleep 1
    else
        echo "⚠️  Warning: $app_path not found, skipping $app_name"
    fi
done

echo ""
echo "✅ All development servers started!"
echo ""
echo "🌐 Access your applications:"
echo "  • Landing Page:    http://localhost:3000"
echo "  • Admin Console:   http://localhost:3001"
echo "  • Merchant App:    http://localhost:3002"
echo "  • Cashier App:     http://localhost:3003"
echo "  • Courier App:     http://localhost:3004"
echo "  • Customer App:    http://localhost:3005"
echo "  • Facing Display:  http://localhost:3006"
echo "  • Kiosk App:       http://localhost:3007"
echo "  • Kitchen App:     http://localhost:3008"
echo "  • Notifier App:    http://localhost:3009"
echo "  • Repairer App:    http://localhost:3010"
echo "  • Staff App:       http://localhost:3011"
echo "  • Waiter App:      http://localhost:3012"
echo "  • Support App:     http://localhost:3013"
echo "  • Training App:    http://localhost:3014"
echo "  • Marketing App:   http://localhost:3015"
echo ""
echo "📝 Logs are saved in /tmp/mircaz-[port].log"
echo "🛑 To stop all servers, run: ./stop-all.sh"
echo ""
echo "Press Ctrl+C to stop monitoring (servers will continue running)"

# Monitor the processes
while true; do
    sleep 5
    echo -n "."
done
