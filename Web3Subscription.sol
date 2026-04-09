// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/*
    Decentralized Multi-App Subscription Smart Contract

    This contract manages subscription plans for multiple content apps
    (for example NETFLIX, JIOHOTSTAR, ZEE5) without payment gateways.
    Users pay in ETH directly to subscribe/renew specific app plans.
*/

contract Web3Subscription {

    // STATE VARIABLES

    address public owner;

    struct Plan {
        uint256 price;
        uint256 duration;
        bool isActive;
    }

    // planId => plan data
    mapping(bytes32 => Plan) public plans;

    // user => planId => expiry timestamp
    mapping(address => mapping(bytes32 => uint256)) public userExpiries;


    // EVENTS

    // Triggered when owner creates or updates a plan
    event PlanUpdated(
        bytes32 indexed planId,
        uint256 price,
        uint256 duration,
        bool isActive
    );

    // Triggered when a user subscribes to a plan
    event Subscribed(
        address indexed subscriber,
        bytes32 indexed planId,
        uint256 expiresAt
    );

    // Triggered when a user renews a plan
    event Renewed(
        address indexed subscriber,
        bytes32 indexed planId,
        uint256 expiresAt
    );

    // Triggered when the owner withdraws the earnings
    event FundsWithdrawn(
        address owner,
        uint256 amount
    );


    // MODIFIERS

    // Only the owner (You) can call certain functions
    modifier onlyOwner() {
        require(msg.sender == owner, "Only the owner can do this");
        _;
    }


    // CONSTRUCTOR

    /*
        Constructor runs once and initializes a few default plans.
        Plan IDs use uppercase bytes text (e.g. "NETFLIX").
    */
    constructor() {
        owner = msg.sender;

        _setPlan("NETFLIX", 0.01 ether, 30 days, true);
        _setPlan("JIOHOTSTAR", 0.008 ether, 30 days, true);
        _setPlan("ZEE5", 0.006 ether, 30 days, true);
    }


    // MAIN FUNCTIONS


    function subscribe(bytes32 _planId) public payable {
        Plan memory plan = plans[_planId];
        require(plan.isActive, "Plan is inactive or missing");
        require(msg.value == plan.price, "Incorrect ETH amount");

        uint256 currentExpiry = userExpiries[msg.sender][_planId];
        if (currentExpiry > block.timestamp) {
            userExpiries[msg.sender][_planId] = currentExpiry + plan.duration;
        } else {
            userExpiries[msg.sender][_planId] = block.timestamp + plan.duration;
        }

        emit Subscribed(msg.sender, _planId, userExpiries[msg.sender][_planId]);
    }

    function renew(bytes32 _planId) public payable {
        Plan memory plan = plans[_planId];
        require(plan.isActive, "Plan is inactive or missing");
        require(msg.value == plan.price, "Incorrect ETH amount");
        require(userExpiries[msg.sender][_planId] > 0, "No existing subscription");

        uint256 currentExpiry = userExpiries[msg.sender][_planId];
        if (currentExpiry > block.timestamp) {
            userExpiries[msg.sender][_planId] = currentExpiry + plan.duration;
        } else {
            userExpiries[msg.sender][_planId] = block.timestamp + plan.duration;
        }

        emit Renewed(msg.sender, _planId, userExpiries[msg.sender][_planId]);
    }


    // VIEW FUNCTIONS


    function checkSubscription(address _user, bytes32 _planId) public view returns (bool) {
        return userExpiries[_user][_planId] > block.timestamp;
    }

    function getUserExpiry(address _user, bytes32 _planId) public view returns (uint256) {
        return userExpiries[_user][_planId];
    }

    function getPlan(bytes32 _planId) public view returns (uint256 price, uint256 duration, bool isActive) {
        Plan memory plan = plans[_planId];
        return (plan.price, plan.duration, plan.isActive);
    }


    // OWNER FUNCTIONS


    function setPlan(
        bytes32 _planId,
        uint256 _price,
        uint256 _duration,
        bool _isActive
    ) public onlyOwner {
        _setPlan(_planId, _price, _duration, _isActive);
    }

    function _setPlan(
        bytes32 _planId,
        uint256 _price,
        uint256 _duration,
        bool _isActive
    ) internal {
        require(_planId != bytes32(0), "Invalid plan ID");
        require(_price > 0, "Price must be > 0");
        require(_duration > 0, "Duration must be > 0");

        plans[_planId] = Plan({
            price: _price,
            duration: _duration,
            isActive: _isActive
        });

        emit PlanUpdated(_planId, _price, _duration, _isActive);
    }

    function withdrawFunds() public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");

        // The modern, recommended way to send ETH safely
        (bool success, ) = payable(owner).call{value: balance}("");
        require(success, "Transfer failed.");

        emit FundsWithdrawn(owner, balance);
    }
}