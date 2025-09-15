#!/bin/bash

echo "🔍 Starting all mircaz preview servers..."
echo "========================================="

# Array of apps with their paths and ports
declare -a apps=(
    "apps/public/landing-page/web:5000:Landing Page"
    "apps/internal/admin-console/web:5001:Admin Console"
    "apps/client/merchant-app/web:5002:Merchant App"
    "apps/client/cashier-app/web:5003:Cashier App"
    "apps/client/courier-app/web:5004:Courier App"
    "apps/client/customer-app/web:5005:Customer App"
    "apps/client/facing-display/web:5006:Facing Display"
    "apps/client/kiosk-app/web:5007:Kiosk App"
    "apps/client/kitchen-app/web:5008:Kitchen App"
    "apps/client/notifier-app/web:5009:Notifier App"
    "apps/client/repairer-app/web:5010:Repairer App"
    "apps/client/staff-app/web:5011:Staff App"
    "apps/client/waiter-app/web:5012:Waiter App"
    "apps/internal/support-app/web:5013:Support App"
    "apps/internal/training-app/web:5014:Training App"
    "apps/public/marketing-app:5015:Marketing App"
)

echo "Starting preview servers..."
echo ""

# Start each app in background
for app_info in "${apps[@]}"; do
    IFS=':' read -r app_path port app_name <<< "$app_info"
    
    if [ -d "$app_path" ]; then
        echo "🔍 Starting $app_name preview on http://localhost:$port"
        cd "$app_path" && pnpm run preview > "/tmp/mircaz-preview-$port.log" 2>&1 &
        cd - > /dev/null
        sleep 1
    else
        echo "⚠️  Warning: $app_path not found, skipping $app_name"
    fi
done

echo ""
echo "✅ All preview servers started!"
echo ""
echo "🔍 Preview your applications:"
echo "  • Landing Page:    http://localhost:5000"
echo "  • Admin Console:   http://localhost:5001"
echo "  • Merchant App:    http://localhost:5002"
echo "  • Cashier App:     http://localhost:5003"
echo "  • Courier App:     http://localhost:5004"
echo "  • Customer App:    http://localhost:5005"
echo "  • Facing Display:  http://localhost:5006"
echo "  • Kiosk App:       http://localhost:5007"
echo "  • Kitchen App:     http://localhost:5008"
echo "  • Notifier App:    http://localhost:5009"
echo "  • Repairer App:    http://localhost:5010"
echo "  • Staff App:       http://localhost:5011"
echo "  • Waiter App:      http://localhost:5012"
echo "  • Support App:     http://localhost:5013"
echo "  • Training App:    http://localhost:5014"
echo "  • Marketing App:   http://localhost:5015"
echo ""
echo "📝 Logs are saved in /tmp/mircaz-preview-[port].log"
echo "🛑 To stop all servers, run: ./stop-all.sh"
echo ""
echo "Press Ctrl+C to stop monitoring (servers will continue running)"

# Monitor the processes
while true; do
    sleep 5
    echo -n "."
done
