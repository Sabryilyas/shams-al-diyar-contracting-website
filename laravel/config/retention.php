<?php
return [
    // No records are removed until an operator explicitly sets a policy.
    'days'=>(int) env('CLOSED_RETENTION_DAYS',0),
];
