#!/bin/bash

echo "🏗️  Building all mircaz applications..."
echo "========================================"

# Build all apps using pnpm workspace
pnpm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ All applications built successfully!"
    echo ""
    echo "📦 Built applications:"
    echo "  • Landing Page (port 3000/5000)"
    echo "  • Admin Console (port 3001/5001)" 
    echo "  • Merchant App (port 3002/5002)"
    echo "  • Cashier App (port 3003/5003)"
    echo "  • Courier App (port 3004/5004)"
    echo "  • Customer App (port 3005/5005)"
    echo "  • Facing Display (port 3006/5006)"
    echo "  • Kiosk App (port 3007/5007)"
    echo "  • Kitchen App (port 3008/5008)"
    echo "  • Notifier App (port 3009/5009)"
    echo "  • Repairer App (port 3010/5010)"
    echo "  • Staff App (port 3011/5011)"
    echo "  • Waiter App (port 3012/5012)"
    echo "  • Support App (port 3013/5013)"
    echo "  • Training App (port 3014/5014)"
    echo "  • Marketing App (port 3015/5015)"
else
    echo ""
    echo "❌ Build failed! Check the errors above."
    exit 1
fi
